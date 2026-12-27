package com.mvp.jobxpa.refreshtoken.dto;

import com.mvp.jobxpa.refreshtoken.enums.DeviceType;

import lombok.AllArgsConstructor;
import lombok.Getter;

@Getter
@AllArgsConstructor
public class DeviceMetaData {

    private String browser;

    private String operatingSystem;

    private String deviceName;

    private DeviceType deviceType;
}