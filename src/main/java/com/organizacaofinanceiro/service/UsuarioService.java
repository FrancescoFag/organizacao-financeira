
package com.organizacaofinanceiro.service;

import com.organizacaofinanceiro.model.Usuario;
import com.organizacaofinanceiro.repository.UsuarioRepository;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import java.math.BigDecimal;

@Service
public class UsuarioService {

    private final UsuarioRepository repository;
    private final BCryptPasswordEncoder passwordEncoder =
            new BCryptPasswordEncoder();

    public UsuarioService(UsuarioRepository repository) {
        this.repository = repository;
    }

    public Usuario buscarPorId(Integer id) {
        return repository.findById(id).orElse(null);
    }

    public java.math.BigDecimal consultarLimiteMensal(Integer idUsuario) {
        Usuario usuario = buscarPorId(idUsuario);

        if (usuario == null) {
            throw new IllegalArgumentException("Usuario nao encontrado");
        }

        return usuario.getLimiteMensal();
    }

    public Usuario cadastrarUsuario(Usuario usuario) {

        if (repository.findByEmail(usuario.getEmail()).isPresent()) {
            throw new IllegalArgumentException("Email ja cadastrado");
        }

        usuario.setId(null);
        usuario.setSenha(passwordEncoder.encode(usuario.getSenha()));

        return repository.save(usuario);
    }

    public Usuario realizarLogin(String email, String senha) {

        Usuario usuario = repository.findByEmail(email)
                .orElseThrow(() ->
                        new IllegalArgumentException("Email ou senha invalidos"));

        if (!passwordEncoder.matches(senha, usuario.getSenha())) {
            throw new IllegalArgumentException("Email ou senha invalidos");
        }

        return usuario;
    }

    public Usuario atualizarLimiteMensal(Integer idUsuario, BigDecimal limite) {

        if (limite == null || limite.signum() < 0) {
            throw new IllegalArgumentException("Limite invalido");
        }

        Usuario usuario = buscarPorId(idUsuario);

        if (usuario == null) {
            throw new IllegalArgumentException("Usuario nao encontrado");
        }

        usuario.setLimiteMensal(limite);

        return repository.save(usuario);
    }
    public Usuario bloquearUsuario(Integer idUsuario) {
        return repository.buscarParaAtualizacao(idUsuario)
                .orElseThrow(() ->
                        new IllegalArgumentException("Usuario nao encontrado"));
    }
}