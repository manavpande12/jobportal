package com.mvp.jobxpa;

import java.util.TimeZone;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class JobxpaApplication {
	public static void main(String[] args) {
		String tz = System.getenv().getOrDefault("APP_TIMEZONE", "Asia/Kolkata");
		TimeZone.setDefault(TimeZone.getTimeZone(tz));
		SpringApplication.run(JobxpaApplication.class, args);
	}
}
