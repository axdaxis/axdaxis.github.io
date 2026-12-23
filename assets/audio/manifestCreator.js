const fs = require('node:fs');
//these should really only be mp3s so like
// i was originally gonna use this for a widget but it didn't fit so whatever
let obj = {
    "tracks": []
}
fs.readdirSync(__dirname).forEach(file => {
    if (file.match(".mp3")) {
        obj.tracks.push({"src": file})
    }
});

fs.writeFileSync("./tracks/manifest.json", JSON.stringify(obj))
