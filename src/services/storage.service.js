import ImageKit from "@imagekit/nodejs";

const imagekit = new ImageKit({
     privateKey : "private_cUJ1wweI6hUn57RZXrjVUYr435c="
})

async function uploadFile(file){
    console.log(file.buffer)
    const result = await imagekit.files.upload({
        file : file.buffer.toString("base64"),
        fileName : file.originalname
    })

    console.log(result)

    return result
}

export default uploadFile