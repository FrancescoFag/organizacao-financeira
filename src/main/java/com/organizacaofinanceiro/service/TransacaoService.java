
package com.organizacaofinanceiro.service;

import com.organizacaofinanceiro.model.Transacao;
import com.organizacaofinanceiro.model.Usuario;
import com.organizacaofinanceiro.repository.TransacaoRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

@Service
public class TransacaoService {

    private final TransacaoRepository repository;
    private final UsuarioService usuarioService;
    private final CategoriaService categoriaService;

    public TransacaoService(
            TransacaoRepository repository,
            UsuarioService usuarioService,
            CategoriaService categoriaService) {

        this.repository = repository;
        this.usuarioService = usuarioService;
        this.categoriaService = categoriaService;
    }

    public List<Transacao> listarTransacoes() {
        return repository.findAll();
    }

    public List<Transacao> listarPorUsuario(Integer idUsuario) {
        return repository.findByIdUsuario(idUsuario);
    }

    @Transactional
    public Transacao cadastrarTransacao(Transacao transacao) {

        usuarioService.bloquearUsuario(transacao.getIdUsuario());

        validarCategoria(transacao);
        validarSaldo(transacao);

        transacao.setId(null);

        return repository.save(transacao);
    }

    public Transacao buscarPorId(Integer id) {
        return repository.findById(id).orElse(null);
    }

    @Transactional
    public Transacao editarTransacao(Integer id, Transacao transacao) {

        usuarioService.bloquearUsuario(transacao.getIdUsuario());

        Transacao existente = buscarPorId(id);

        if (existente == null) {
            return null;
        }

        if (!transacao.getIdUsuario().equals(existente.getIdUsuario())) {
            throw new IllegalArgumentException("Acesso proibido");
        }

        validarCategoria(transacao);
        validarSaldoEdicao(existente, transacao);

        transacao.setId(id);

        return repository.save(transacao);
    }

    @Transactional
    public boolean excluirTransacao(Integer id, Integer idUsuario) {

        usuarioService.bloquearUsuario(idUsuario);

        Transacao transacao = buscarPorId(id);

        if (transacao == null) {
            return false;
        }

        if (!idUsuario.equals(transacao.getIdUsuario())) {
            throw new IllegalArgumentException("Acesso proibido");
        }

        validarSaldoExclusao(transacao);

        repository.deleteById(id);

        return true;
    }

    public BigDecimal calcularReceitas() {

        BigDecimal total = BigDecimal.ZERO;

        for (Transacao transacao : repository.findAll()) {
            if ("Entrada".equalsIgnoreCase(transacao.getTipo())) {
                total = total.add(transacao.getValor());
            }
        }

        return total;
    }

    public BigDecimal calcularDespesas() {

        BigDecimal total = BigDecimal.ZERO;

        for (Transacao transacao : repository.findAll()) {
            if ("Saída".equalsIgnoreCase(transacao.getTipo())) {
                total = total.add(transacao.getValor());
            }
        }

        return total;
    }

    public BigDecimal calcularSaldo() {
        return calcularReceitas().subtract(calcularDespesas());
    }

    public BigDecimal calcularReceitasPorUsuario(Integer idUsuario) {

        BigDecimal total = BigDecimal.ZERO;

        for (Transacao transacao : repository.findByIdUsuario(idUsuario)) {
            if ("Entrada".equalsIgnoreCase(transacao.getTipo())) {
                total = total.add(transacao.getValor());
            }
        }

        return total;
    }

    public BigDecimal calcularDespesasPorUsuario(Integer idUsuario) {

        BigDecimal total = BigDecimal.ZERO;

        for (Transacao transacao : repository.findByIdUsuario(idUsuario)) {
            if ("Saída".equalsIgnoreCase(transacao.getTipo())) {
                total = total.add(transacao.getValor());
            }
        }

        return total;
    }

    public BigDecimal calcularSaldoPorUsuario(Integer idUsuario) {

        Usuario usuario = usuarioService.buscarPorId(idUsuario);

        if (usuario == null) {
            throw new IllegalArgumentException("Usuario nao encontrado");
        }

        return usuario.getSaldoInicial()
                .add(calcularReceitasPorUsuario(idUsuario))
                .subtract(calcularDespesasPorUsuario(idUsuario));
    }

    public BigDecimal calcularGastosMensais(Integer idUsuario) {

        BigDecimal total = BigDecimal.ZERO;
        LocalDate hoje = LocalDate.now();

        for (Transacao transacao : repository.findByIdUsuario(idUsuario)) {

            if ("Saída".equalsIgnoreCase(transacao.getTipo())
                    && transacao.getData().getMonth() == hoje.getMonth()
                    && transacao.getData().getYear() == hoje.getYear()) {

                total = total.add(transacao.getValor());
            }
        }

        return total;
    }

    public BigDecimal calcularLimiteRestante(Integer idUsuario) {

        return usuarioService.consultarLimiteMensal(idUsuario)
                .subtract(calcularGastosMensais(idUsuario));
    }

    public String verificarLimiteMensal(Integer idUsuario) {

        BigDecimal limite = usuarioService.consultarLimiteMensal(idUsuario);
        BigDecimal gastos = calcularGastosMensais(idUsuario);

        if (limite.signum() == 0) {
            return "Defina um limite";
        }

        if (gastos.compareTo(limite) > 0) {
            return "Limite ultrapassado";
        }

        if (gastos.compareTo(limite.multiply(new BigDecimal("0.8"))) >= 0) {
            return "Em risco";
        }

        if (gastos.compareTo(limite.multiply(new BigDecimal("0.6"))) >= 0) {
            return "Atenção";
        }

        return "Normal";
    }

    private void validarCategoria(Transacao transacao) {

        var categoria = categoriaService.buscarPorId(
                transacao.getIdCategoria()
        );

        if (categoria == null) {
            throw new IllegalArgumentException("Categoria nao encontrada");
        }

        if (!categoria.getTipo().equalsIgnoreCase(transacao.getTipo())) {
            throw new IllegalArgumentException(
                    "Categoria incompativel com o tipo da transacao"
            );
        }
    }

    private void validarSaldo(Transacao transacao) {

        if ("Saída".equalsIgnoreCase(transacao.getTipo())) {

            BigDecimal saldo = calcularSaldoPorUsuario(
                    transacao.getIdUsuario()
            );

            if (transacao.getValor().compareTo(saldo) > 0) {
                throw new IllegalArgumentException("Saldo insuficiente");
            }
        }
    }

    private void validarSaldoEdicao(
            Transacao existente,
            Transacao nova) {

        BigDecimal saldo = calcularSaldoPorUsuario(
                existente.getIdUsuario()
        );

        if ("Saída".equalsIgnoreCase(existente.getTipo())) {
            saldo = saldo.add(existente.getValor());
        } else {
            saldo = saldo.subtract(existente.getValor());
        }

        if ("Saída".equalsIgnoreCase(nova.getTipo())) {
            saldo = saldo.subtract(nova.getValor());
        } else {
            saldo = saldo.add(nova.getValor());
        }

        if (saldo.signum() < 0) {
            throw new IllegalArgumentException("Saldo insuficiente");
        }
    }

    private void validarSaldoExclusao(Transacao transacao) {

        if ("Entrada".equalsIgnoreCase(transacao.getTipo())) {

            BigDecimal saldo = calcularSaldoPorUsuario(
                    transacao.getIdUsuario()
            );

            if (saldo.subtract(transacao.getValor()).signum() < 0) {
                throw new IllegalArgumentException(
                        "A exclusao deixaria o saldo negativo"
                );
            }
        }
    }
}
