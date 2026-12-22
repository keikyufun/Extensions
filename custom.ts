//% color="#2E86C1" icon="\uf2db" block="APDS9960"
namespace apds9960 {
    const ADDR = 0x39
    const REG_ENABLE = 0x80
    const REG_ATIME = 0x81
    const REG_CONTROL = 0x8F
    const REG_ID = 0x92
    const REG_PDATA = 0x9C

    export enum Channel {
        //% block="明るさ"
        Clear = 0x94,
        //% block="赤"
        Red = 0x96,
        //% block="緑"
        Green = 0x98,
        //% block="青"
        Blue = 0x9A
    }

    // レジスタ書き込み
    function writeReg(reg: number, val: number): void {
        pins.i2cWriteBuffer(ADDR, Buffer.fromArray([reg, val]))
    }

    // 8bit読み出し
    function readReg(reg: number): number {
        pins.i2cWriteNumber(ADDR, reg, NumberFormat.UInt8BE, true)
        return pins.i2cReadNumber(ADDR, NumberFormat.UInt8BE, false)
    }

    // 16bit読み出し 下位が先
    function readReg16(reg: number): number {
        pins.i2cWriteNumber(ADDR, reg, NumberFormat.UInt8BE, true)
        return pins.i2cReadNumber(ADDR, NumberFormat.UInt16LE, false)
    }

    //% block="APDS9960を初期化"
    //% weight=100
    export function init(): void {
        writeReg(REG_ENABLE, 0x00)
        writeReg(REG_ATIME, 0xDB)
        writeReg(REG_CONTROL, 0x01)
        writeReg(REG_ENABLE, 0x01)
        basic.pause(10)
        writeReg(REG_ENABLE, 0x07)
    }

    //% block="APDS9960が接続されている"
    //% weight=90
    export function isConnected(): boolean {
        return readReg(REG_ID) == 0xAB
    }

    //% block="色の値 $ch"
    //% weight=80
    export function color(ch: Channel): number {
        return readReg16(ch)
    }

    export enum RgbChannel {
        //% block="赤"
        Red = 0x96,
        //% block="緑"
        Green = 0x98,
        //% block="青"
        Blue = 0x9A
    }

    // 0から255へ変換
    function scale(raw: number, clear: number): number {
        if (clear == 0) return 0
        return Math.min(255, Math.idiv(raw * 255, clear))
    }

    //% block="RGB値 $ch"
    //% weight=75
    export function rgb(ch: RgbChannel): number {
        return scale(readReg16(ch), readReg16(Channel.Clear))
    }

    //% block="RGBを表示"
    //% weight=65
    export function showRGB(): void {
        // 一括取得
        let c = readReg16(Channel.Clear)
        let r = scale(readReg16(Channel.Red), c)
        let g = scale(readReg16(Channel.Green), c)
        let b = scale(readReg16(Channel.Blue), c)
        basic.showString("R" + r + " G" + g + " B" + b)
    }

    //% block="近接の値"
    //% weight=70
    export function proximity(): number {
        return readReg(REG_PDATA)
    }
}