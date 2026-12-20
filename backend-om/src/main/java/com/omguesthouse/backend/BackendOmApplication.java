package com.omguesthouse.backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.scheduling.annotation.EnableScheduling;

@EnableScheduling
@SpringBootApplication
public class BackendOmApplication {

    public static void main(String[] args) {
        SpringApplication.run(BackendOmApplication.class, args);
    }

}
