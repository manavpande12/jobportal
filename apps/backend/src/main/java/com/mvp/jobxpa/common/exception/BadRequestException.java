package com.mvp.jobxpa.common.exception;

import org.springframework.http.HttpStatus;

import com.mvp.jobxpa.common.enums.ErrorCode;

public class BadRequestException extends AppException {

    public BadRequestException(String message) {
        super(message, HttpStatus.BAD_REQUEST, ErrorCode.VALIDATION_FAILED);
    }
}
