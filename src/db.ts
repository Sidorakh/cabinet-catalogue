import {DataTypes, Model, Optional} from 'sequelize';
import sqlite3 from './sqlite3';

const sequelize = sqlite3();


interface Collection {
    id: string;
    name: string
}

interface CollectionItem {
    id: string;
    name: string;
    photo?: string;
    CollectionId?: string;
}

export const Collection = sequelize.define<Model<Optional<Collection,'id'>>>('Collection',{
    id: {
        type: DataTypes.UUIDV4,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    name: {
        type: DataTypes.TEXT,
        allowNull: false,
    }
});

export const CollectionItem = sequelize.define<Model<Optional<CollectionItem,'id'>>>('CollectionItem',{
    id: {
        type: DataTypes.UUIDV4,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
    },
    name: {
        type: DataTypes.TEXT,
        allowNull: false,
    },
    photo: {
        type: DataTypes.TEXT,
        allowNull: true,
    }
});

Collection.hasMany(CollectionItem);

export function setup_database() {
    sequelize.sync({});
}