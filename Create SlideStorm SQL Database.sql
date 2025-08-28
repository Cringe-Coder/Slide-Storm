CREATE DATABASE SlideStorm;

USE SlideStorm;

CREATE TABLE USER(
	_id INT PRIMARY KEY,
	Username VARCHAR(50),
	Email VARCHAR(100),
	Password VARCHAR(100)
);	

CREATE TABLE Quiz(
	_id INT PRIMARY KEY,
	Quiz_title VARCHAR(100),
	Creator_name VARCHAR(50)
);

CREATE TABLE Cosmetic(
	_id INT PRIMARY KEY,
	Profile_picture BLOB
);

CREATE TABLE Question_Types(
	_id INT PRIMARY KEY,
	Question_type VARCHAR(50)
);

CREATE TABLE user_quiz(
	_id INT PRIMARY KEY,
	User_id INT,
	Quiz_id INT,
	FOREIGN KEY (User_id) REFERENCES USER(_id),
	FOREIGN KEY (Quiz_id) REFERENCES Quiz(_id)
);

CREATE TABLE Question(
	_id INT PRIMARY KEY,
	PAGE INT,
	Question_title VARCHAR(100),
	Picture BLOB,
	Quiz_id INT,
	Question_type_id INT,
	FOREIGN KEY (Quiz_id) REFERENCES Quiz(_id),
	FOREIGN KEY (Question_type_id) REFERENCES Question_Types(_id)
);

CREATE TABLE Answers(
	_id INT PRIMARY KEY,
	Answer_title VARCHAR(100),
	IS_correct BOOLEAN,
	Clicked_counter INT,
	Question_id INT,
	FOREIGN KEY (Question_id) REFERENCES Question(_id)
);