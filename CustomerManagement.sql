CREATE DATABASE CustomerManagementDB;

USE CustomerManagementDB
Create Table Users ( id int Identity (1,1) primary key,
username varchar(100) not null, 
email varchar(100) not null,
passwordHash varchar(255) not null, 
createdate datetime not null default GetDate())

Create Table Customer(  customerId int identity (1,1) primary key, 
customerName varchar(150),  
email varchar(150), 
phone varchar(15),
address varchar (300), 
isdeleted bit, 
createdate datetime ,  
updatedate datetime)


