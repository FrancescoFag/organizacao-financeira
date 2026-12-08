
package com.example.organizacaofinanceiro;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.persistence.autoconfigure.EntityScan;
import org.springframework.data.jpa.repository.config.EnableJpaRepositories;

@SpringBootApplication(scanBasePackages = "com.organizacaofinanceiro")
@EntityScan("com.organizacaofinanceiro.model")
@EnableJpaRepositories("com.organizacaofinanceiro.repository")
public class OrganizacaoFinanceiroApplication {

    public static void main(String[] args) {
        SpringApplication.run(
                OrganizacaoFinanceiroApplication.class, args);
    }
}

