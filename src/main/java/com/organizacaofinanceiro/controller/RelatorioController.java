package com.organizacaofinanceiro.controller;

import com.organizacaofinanceiro.service.RelatorioService;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import org.springframework.http.HttpStatus;
import jakarta.servlet.http.HttpServletRequest;
import java.util.List;
import java.util.Map;

@RestController
@CrossOrigin(origins = "http://localhost:5173", allowCredentials = "true")
@RequestMapping("/relatorios")
public class RelatorioController {

    private final RelatorioService service;

    public RelatorioController(RelatorioService service) {
        this.service = service;
    }

    @GetMapping("/mensal")
    public List<Map<String, Object>> consultarRelatorioMensal(HttpServletRequest request) {
        return service.consultarRelatorioMensal(verificarSessao(request));
    }
    @GetMapping("/categorias")
    public List<Map<String, Object>> consultarGastosPorCategoria(HttpServletRequest request) {
        return service.consultarGastosPorCategoria(verificarSessao(request));
    }
    @GetMapping("/historico")
    public List<Map<String, Object>> consultarHistoricoMensal(HttpServletRequest request) {
        return service.consultarHistoricoMensal(verificarSessao(request));
    }@GetMapping("/limite")
    public List<Map<String, Object>> consultarLimiteMensal(HttpServletRequest request) {
        return service.consultarLimiteMensal(verificarSessao(request));
    }@GetMapping("/painel")
    public List<Map<String, Object>> consultarPainelCompleto(HttpServletRequest request) {
        return service.consultarPainelCompleto(verificarSessao(request));
    }
    private Integer verificarSessao(HttpServletRequest request) {

        var sessao = request.getSession(false);

        if (sessao == null || sessao.getAttribute("idUsuario") == null) {
            throw new ResponseStatusException(
                    HttpStatus.UNAUTHORIZED,
                    "Usuario nao autenticado"
            );
        }

        return (Integer) sessao.getAttribute("idUsuario");
    }
}