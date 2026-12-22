basic.forever(function () {
    pauseUntil(() => apds9960.isConnected())
    apds9960.init()
    basic.showIcon(IconNames.Happy)
    basic.pause(100)
    apds9960.showRGB()
})
