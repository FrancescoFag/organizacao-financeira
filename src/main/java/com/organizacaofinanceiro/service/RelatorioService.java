package com.organizacaofinanceiro.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Map;

@Service
public class RelatorioService {

    private final JdbcTemplate jdbcTemplate;

    public RelatorioService(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public List<Map<String, Object>> consultarRelatorioMensal(Integer idUsuario) {
        return jdbcTemplate.queryForList(
                "SELECT * FROM relatorio_financeiro_mensal WHERE id_usuario = ?",
                idUsuario
        );
    }public List<Map<String, Object>> consultarGastosPorCategoria(Integer idUsuario) {
        return jdbcTemplate.queryForList(
                "SELECT * FROM relatorio_gastos_categoria WHERE id_usuario = ?",
                idUsuario
        );
    }public List<Map<String, Object>> consultarHistoricoMensal(Integer idUsuario) {
        return jdbcTemplate.queryForList(
                "SELECT * FROM relatorio_historico_mensal WHERE id_usuario = ? ORDER BY mes",
                idUsuario
        );
    }public List<Map<String, Object>> consultarLimiteMensal(Integer idUsuario) {
        return jdbcTemplate.queryForList(
                "SELECT * FROM relatorio_limite_mensal WHERE id_usuario = ?",
                idUsuario
        );
    }public List<Map<String, Object>> consultarPainelCompleto(Integer idUsuario) {
        return jdbcTemplate.queryForList(
                "SELECT * FROM painel_completo WHERE id_usuario = ?",
                idUsuario
        );
    }
}