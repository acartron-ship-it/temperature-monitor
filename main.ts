basic.forever(function () {
    if (input.temperature() == 99) {
        music.play(music.stringPlayable("- - - - - - - - ", 120), music.PlaybackMode.UntilDone)
    } else {
        music.stopAllSounds()
    }
})
