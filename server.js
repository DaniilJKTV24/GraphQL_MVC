// --- Imports --- //
require('dotenv').config();

//Import express - framework for web-server creation
const express = require('express');
//Import middleware to handle GraphQL queries
const { graphqlHTTP } = require('express-graphql');
//Import our GraphQL schema
const schema = require('./graphql/schema');
//Import Sequelize instance to work with DB
const sequelize = require('./config/database');
//Import path module to work with routes to files
const path = require('path');

// --- Application setup --- //
//Create an instance of the Express application
const app = express();

// --- Middleware --- //
//Middleware for handling JSON body queries
app.use(express.json());
//Middleware for handling URL-encoded body queries
app.use(express.urlencoded({ extended: true }));
//Middleware for serving static files from the 'public' folder
app.use(express.static(path.join(__dirname, 'public')));

// --- GraphQL Endpoint --- //
//Set up the endpoint '/graphql'
app.use('/graphql', graphqlHTTP({
	schema: schema, //Pass our schema
	graphiql: true, //Turn on GraphQL - convenient tool for testing GraphQL queries in a browser
}));

// --- Routing --- //
//The main route that passes the main HTML page
app.get('/', (req, res) => {
	res.sendFile(path.join(__dirname, 'views', 'index.html'));
});

// --- Server start --- //
//Define port which server works on
const PORT = process.env.PORT;

//Synchronize models with DB and start the server
sequelize.sync()
	.then(() => {
		console.log('Database is connected and synchronized.');
		app.listen(PORT, () => {
			console.log(`Server is started on port ${PORT}. Open http://localhost:${PORT}`);
			console.log(`GraphQL can be accessed by the address http://localhost:${PORT}/graphql`);
		});
	})
	.catch(err => {
		console.error('Error database connection.', err);
	});
