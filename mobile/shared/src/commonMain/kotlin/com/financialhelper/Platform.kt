package com.financialhelper

interface Platform {
    val name: String
}

expect fun getPlatform(): Platform
