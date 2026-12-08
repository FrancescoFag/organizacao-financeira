package com.organizacaofinanceiro.controller;

import com.organizacaofinanceiro.service.UsuarioService;
import org.springframework.web.bind.annotation.*;
import java.math.BigDecimal;
import com.organizacaofinanceiro.model.Usuario;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import jakarta.servlet.http.HttpServletRequest;
import org.springframework.security.web.csrf.CsrfToken;

@RestController
@CrossOrigin(origins = "http://localhost:5173",
        allowCredentials = "true")
@RequestMapping("/usuarios")
public class UsuarioController {

    private final UsuarioService service;

    public UsuarioController(UsuarioService service) {
        this.service = service;
    }

    @GetMapping("/{id}/limite")
    public ResponseEntity<BigDecimal> consultarLimiteMensal(
            @PathVariable Integer id,
            HttpServletRequest request) {

        var sessao = request.getSession(false);

        if (sessao == null || sessao.getAttribute("idUsuario") == null) {
            return ResponseEntity.status(401).build();
        }

        if (!id.equals(sessao.getAttribute("idUsuario"))) {
            return ResponseEntity.status(403).build();
        }

        return ResponseEntity.ok(service.consultarLimiteMensal(id));
    }
    @PostMapping("/cadastro")
    public ResponseEntity<Usuario> cadastrarUsuario(
            @Valid @RequestBody Usuario usuario) {

        return ResponseEntity.status(201)
                .body(service.cadastrarUsuario(usuario));
    }
    @PostMapping("/login")
    public ResponseEntity<Usuario> realizarLogin(
            @RequestBody Usuario usuario,
            HttpServletRequest request) {

        try {
            Usuario autenticado = service.realizarLogin(
                    usuario.getEmail(),
                    usuario.getSenha());

            if (request.getSession(false) != null) {
                request.getSession(false).invalidate();
            }

            request.getSession(true)
                    .setAttribute("idUsuario", autenticado.getId());

            return ResponseEntity.ok(autenticado);

        } catch (IllegalArgumentException e) {
            return ResponseEntity.status(401).build();
        }
    }
    @PostMapping("/logout")
    public ResponseEntity<Void> realizarLogout(
            HttpServletRequest request) {

        if (request.getSession(false) != null) {
            request.getSession(false).invalidate();
        }

        return ResponseEntity.noContent().build();
    }
    @GetMapping("/csrf")
    public CsrfToken obterCsrfToken(CsrfToken token) {
        return token;
    }
    @PutMapping("/limite")
    public ResponseEntity<Usuario> atualizarLimite(
            @RequestBody BigDecimal limite,
            HttpServletRequest request) {

        var sessao = request.getSession(false);

        if (sessao == null || sessao.getAttribute("idUsuario") == null) {
            return ResponseEntity.status(401).build();
        }

        Integer idUsuario = (Integer) sessao.getAttribute("idUsuario");

        return ResponseEntity.ok(
                service.atualizarLimiteMensal(idUsuario, limite)
        );
    }
    @GetMapping("/perfil")
    public ResponseEntity<Usuario> consultarPerfil(
            HttpServletRequest request) {

        var sessao = request.getSession(false);

        if (sessao == null || sessao.getAttribute("idUsuario") == null) {
            return ResponseEntity.status(401).build();
        }

        Integer idUsuario = (Integer) sessao.getAttribute("idUsuario");

        Usuario usuario = service.buscarPorId(idUsuario);

        if (usuario == null) {
            return ResponseEntity.notFound().build();
        }

        return ResponseEntity.ok(usuario);
    }
}