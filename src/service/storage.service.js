import ImageKit from "@imagekit/nodejs";
import dotenv, { config } from 'dotenv'

dotenv.config()

const imageKit = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
})

async function uploadFile(buffer){

    const result = await imageKit.files.upload({
          file: buffer.toString("base64"),
          fileName: "image.png"
    })

    return result
}

export default uploadFile