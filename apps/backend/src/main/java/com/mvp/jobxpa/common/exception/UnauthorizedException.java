package com.mvp.jobxpa.common.exception;

import org.springframework.http.HttpStatus;

import com.mvp.jobxpa.common.enums.ErrorCode;

public class UnauthorizedException extends AppException {

    public UnauthorizedException(String message, ErrorCode errorCode) {
        super(message, HttpStatus.UNAUTHORIZED, errorCode);
    }
}