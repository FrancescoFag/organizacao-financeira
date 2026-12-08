package com.organizacaofinanceiro.repository;

import com.organizacaofinanceiro.model.Transacao;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TransacaoRepository
        extends JpaRepository<Transacao, Integer> {
    List<Transacao> findByIdUsuario(Integer idUsuario);
}