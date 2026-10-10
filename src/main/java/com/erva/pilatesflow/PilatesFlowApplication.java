package com.erva.pilatesflow;

import com.erva.pilatesflow.entity.Exercise;
import com.erva.pilatesflow.repository.ExerciseRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;


@SpringBootApplication
public class PilatesFlowApplication {

    public static void main(String[] args) {
        SpringApplication.run(PilatesFlowApplication.class, args);
    }
    @Bean
    public CommandLineRunner initData(ExerciseRepository repository) {
        return args -> {
            if (repository.count() == 0) {
                Exercise ex1 = new Exercise();
                ex1.setName("Cat-Cow Stretch");
                ex1.setDescription("Sırt kaslarını esnetir ve omurgayı rahatlatır.");
                ex1.setTargetGender("Kadın");
                ex1.setTargetPart("Sırt");
                repository.save(ex1);

                Exercise ex2 = new Exercise();
                ex2.setName("Glute Bridge");
                ex2.setDescription("Arka bacak ve kalça kaslarını çalıştırır.");
                ex2.setTargetGender("Kadın");
                ex2.setTargetPart("Bacak");
                repository.save(ex2);

                System.out.println("Örnek Pilates hareketleri eklendi! ✅");
            }
        };
    }
}