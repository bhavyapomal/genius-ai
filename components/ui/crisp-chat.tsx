"use client";

import { useEffect } from "react";
import { Crisp } from "crisp-sdk-web";

export const CrispChat = () => {
    useEffect(() => {
        Crisp.configure("af69e02e-5433-49d2-aadb-be4d3340cdc0");
    }, []);

    return null;
};