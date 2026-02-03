import express from 'express';
import dotenv from 'dotenv';
import fs from 'fs';
import path from 'path';

import { Collection, CollectionItem, setup_database } from './db';
import multer from 'multer';

dotenv.config({quiet: true});
setup_database();
const app = express();
const storage = multer.memoryStorage();
const upload = multer({storage});


app.listen(process.env.PORT);
app.use(express.json());


app.get('/api/collections',async(req,res)=>{
    const collections = await Collection.findAll();
    return res.json({
        status: 'success',
        collections: collections.map(v=>v.get()),
    })
});

app.post('/api/collections',async(req,res)=>{
    const collection = await Collection.create({name: req.body.name});
    return res.json({
        status: 'success',
        collection: collection.get(),
    });
});

app.get('/api/collections/:collection_id',async(req,res)=>{
    const collection = await Collection.findByPk(req.params.collection_id,{include: CollectionItem});
    if (collection == null) {
        return res.status(404).json({
            status: 'failure',
            reason: `collection ${req.params.collection_id} not found`
        });
    }
    res.json({
        status: 'success',
        collection: collection.get(),
    })
});

app.post('/api/collections/:collection_id',upload.single('photo'),async(req,res)=>{
    const item =  CollectionItem.build({name: req.body.name, CollectionId: req.params.collection_id as string});

    if (req.file) {
        const fname = `./media/${item.get('id')}${path.extname(req.file.originalname)}`;
        fs.writeFileSync(fname,req.file.buffer);
        item.set('photo',fname);
    }
    await item.save();

    //console.log(item.get());
    res.json({
        status: 'success',
        item: item.get(),
    });
});

app.get('/api/items/:item_id',async(req,res)=>{
    const item = await CollectionItem.findByPk(req.params.item_id);
    if (item == null) {
        return res.status(404).json({
            status: 'failure',
            reason: `item ${req.params.item_id} not found`
        });
    }
    return res.json({
        status: 'success',
        item: item.get(),
    });
});


app.use('/api/media',express.static(path.join(process.cwd(),'/media')));

app.use(express.static(path.join(process.cwd(),'cabinet-frontend/dist')))