package com.organizacaofinanceiro.controller;

import com.organizacaofinanceiro.model.Transacao;
import com.organizacaofinanceiro.service.TransacaoService;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import jakarta.validation.Valid;
import java.util.List;
import java.math.BigDecimal;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;

@RestController
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RequestMapping("/transacoes")
public class TransacaoController {

    private final TransacaoService service;

    public TransacaoController(TransacaoService service) {
        this.service = service;
    }

    @GetMapping
    public List<Transacao> listarTransacoes(
            HttpServletRequest request) {

        Integer idUsuario = verificarSessao(request);

        return service.listarPorUsuario(idUsuario);
    }

    @GetMapping("/usuario/{idUsuario}")
    public List<Transacao> listarPorUsuario(
            @PathVariable Integer idUsuario,
            HttpServletRequest request) {

        verificarUsuario(idUsuario, request);

        return service.listarPorUsuario(idUsuario);
    }

    @PostMapping
    public Transacao cadastrarTransacao(
            @Valid @RequestBody Transacao transacao,
            HttpServletRequest request) {

        Integer idUsuario = verificarSessao(request);

        transacao.setIdUsuario(idUsuario);

        return service.cadastrarTransacao(transacao);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Transacao> buscarPorId(
            @PathVariable Integer id,
            HttpServletRequest request) {

        Integer idUsuario = verificarSessao(request);

        Transacao transacao = service.buscarPorId(id);

        if (transacao == null) {
            return ResponseEntity.notFound().build();
        }

        if (!idUsuario.equals(transacao.getIdUsuario())) {
            return ResponseEntity.status(403).build();
        }

        return ResponseEntity.ok(transacao);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Transacao> editarTransacao(
            @PathVariable Integer id,
            @Valid @RequestBody Transacao transacao,
            HttpServletRequest request) {

        Integer idUsuario = verificarSessao(request);

        Transacao existente = service.buscarPorId(id);

        if (existente == null) {
            return ResponseEntity.notFound().build();
        }

        if (!idUsuario.equals(existente.getIdUsuario())) {
            return ResponseEntity.status(403).build();
        }

        transacao.setIdUsuario(idUsuario);

        Transacao editada = service.editarTransacao(id, transacao);

        if (editada == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(editada);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> excluirTransacao(
            @PathVariable Integer id,
            HttpServletRequest request) {

        Integer idUsuario = verificarSessao(request);

        Transacao transacao = service.buscarPorId(id);

        if (transacao == null) {
            return ResponseEntity.notFound().build();
        }

        if (!idUsuario.equals(transacao.getIdUsuario())) {
            return ResponseEntity.status(403).build();
        }

        if (service.excluirTransacao(id, idUsuario)){
            return ResponseEntity.noContent().build();
        }

        return ResponseEntity.notFound().build();
    }

    @GetMapping("/saldo")
    public BigDecimal calcularSaldo(
            HttpServletRequest request) {

        Integer idUsuario = verificarSessao(request);

        return service.calcularSaldoPorUsuario(idUsuario);
    }

    @GetMapping("/receitas")
    public BigDecimal calcularReceitas(
            HttpServletRequest request) {

        Integer idUsuario = verificarSessao(request);

        return service.calcularReceitasPorUsuario(idUsuario);
    }

    @GetMapping("/despesas")
    public BigDecimal calcularDespesas(
            HttpServletRequest request) {

        Integer idUsuario = verificarSessao(request);

        return service.calcularDespesasPorUsuario(idUsuario);
    }

    @GetMapping("/usuario/{idUsuario}/receitas")
    public BigDecimal calcularReceitasPorUsuario(
            @PathVariable Integer idUsuario,
            HttpServletRequest request) {

        verificarUsuario(idUsuario, request);

        return service.calcularReceitasPorUsuario(idUsuario);
    }

    @GetMapping("/usuario/{idUsuario}/despesas")
    public BigDecimal calcularDespesasPorUsuario(
            @PathVariable Integer idUsuario,
            HttpServletRequest request) {

        verificarUsuario(idUsuario, request);

        return service.calcularDespesasPorUsuario(idUsuario);
    }

    @GetMapping("/usuario/{idUsuario}/saldo")
    public BigDecimal calcularSaldoPorUsuario(
            @PathVariable Integer idUsuario,
            HttpServletRequest request) {

        verificarUsuario(idUsuario, request);

        return service.calcularSaldoPorUsuario(idUsuario);
    }

    @GetMapping("/usuario/{idUsuario}/gastos-mensais")
    public BigDecimal calcularGastosMensais(
            @PathVariable Integer idUsuario,
            HttpServletRequest request) {

        verificarUsuario(idUsuario, request);

        return service.calcularGastosMensais(idUsuario);
    }

    @GetMapping("/usuario/{idUsuario}/limite-restante")
    public BigDecimal calcularLimiteRestante(
            @PathVariable Integer idUsuario,
            HttpServletRequest request) {

        verificarUsuario(idUsuario, request);

        return service.calcularLimiteRestante(idUsuario);
    }

    @GetMapping("/usuario/{idUsuario}/alerta-limite")
    public String verificarLimiteMensal(
            @PathVariable Integer idUsuario,
            HttpServletRequest request) {

        verificarUsuario(idUsuario, request);

        return service.verificarLimiteMensal(idUsuario);
    }

    private Integer verificarSessao(HttpServletRequest request) {

        var sessao = request.getSession(false);

        if (sessao == null || sessao.getAttribute("idUsuario") == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Usuario nao autenticado");
        }

        return (Integer) sessao.getAttribute("idUsuario");
    }

    private void verificarUsuario(
            Integer idUsuario,
            HttpServletRequest request) {

        Integer usuarioConectado = verificarSessao(request);

        if (!usuarioConectado.equals(idUsuario)) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "Acesso proibido");
        }
    }
}