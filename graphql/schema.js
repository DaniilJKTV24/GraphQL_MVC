//Import needed components from graphql library
const { GraphQLObjectType, GraphQLSchema, GraphQLID, GraphQLString, GraphQLList, GraphQLInt, GraphQLNonNull } = require('graphql');

//Import our model Tank
const Tank = require('../models/tank');

//Define GraphQL type for our Toy model
//It's like a "template" for GraphQl, describing model fields
const TankType = new GraphQLObjectType({
	name: 'Tank',
	fields: () => ({
		id: { type: GraphQLID },
		tankName: { type: GraphQLString },
		country: { type: GraphQLString },
		yearIntroduced: { type: GraphQLInt },
		armorThickness: { type: GraphQLInt },
		mainArmament: { type: GraphQLString },
		crewSize: { type: GraphQLInt },
		tankType: { type: GraphQLString },
		range: { type: GraphQLInt },
		speed: { type: GraphQLInt },
		historicalNotes: { type: GraphQLString },
		image: { type: GraphQLString }
	})
});

//Define root queries
//It's the entry point for obtaining data
const RootQuery = new GraphQLObjectType({
	name: 'RootQueryType',
	fields: {
		//Query to get one tank by ID
		tank: {
			type: TankType,
			args: { id: { type: new GraphQLNonNull(GraphQLID) } }, //ID argument is required
			resolve(parent, args) {
				return Tank.findByPk(args.id);
			}
		},
		//Query to get a list of all tanks
		tanks: {
			type: new GraphQLList(TankType),
			resolve(parent, args) {
				return Tank.findAll();
			}
		}
	}
});

//Define mutations
//It's the entry point for changing data (create, update, delete)
const Mutation = new GraphQLObjectType({
	name: 'Mutation',
	fields: {
		//Mutation to add a new tank
		addTank: {
			type: TankType,
			args: {
				tankName: { type: GraphQLString },
				country: { type: GraphQLString },
				yearIntroduced: { type: GraphQLInt },
				armorThickness: { type: GraphQLInt },
				mainArmament: { type: GraphQLString },
				crewSize: { type: GraphQLInt },
				tankType: { type: GraphQLString },
				range: { type: GraphQLInt },
				speed: { type: GraphQLInt },
				historicalNotes: { type: GraphQLString },
				image: { type: GraphQLString }
			},
			async resolve(parent, args) {
				try {
					const tank = await Tank.create({
						tankName: args.tankName,
						country: args.country,
						yearIntroduced: args.yearIntroduced,
						armorThickness: args.armorThickness,
						mainArmament: args.mainArmament,
						crewSize: args.crewSize,
						tankType: args.tankType,
						range: args.range,
						speed: args.speed,
						historicalNotes: args.historicalNotes,
						image: args.image
					});
					return tank;
				} catch (error) {
					throw new Error('Failed to create tank: ' + error.message);
				}
			}
		},
		//Mutation to update the tank
		updateTank: {
			type: TankType,
			args: {
				id: { type: new GraphQLNonNull(GraphQLID) },
				tankName: { type: GraphQLString },
				country: { type: GraphQLString },
				yearIntroduced: { type: GraphQLInt },
				armorThickness: { type: GraphQLInt },
				mainArmament: { type: GraphQLString },
				crewSize: { type: GraphQLInt },
				tankType: { type: GraphQLString },
				range: { type: GraphQLInt },
				speed: { type: GraphQLInt },
				historicalNotes: { type: GraphQLString },
				image: { type: GraphQLString }
			},
			async resolve(parent, args) {
				const tank = await Tank.findByPk(args.id);
				if (!tank) {
					throw new Error('Tank not found');
				}

				// Update only fields that were provided
				tank.tankName = args.tankName ?? tank.tankName;
				tank.country = args.country ?? tank.country;
				tank.yearIntroduced = args.yearIntroduced ?? tank.yearIntroduced;
				tank.armorThickness = args.armorThickness ?? tank.armorThickness;
				tank.mainArmament = args.mainArmament ?? tank.mainArmament;
				tank.crewSize = args.crewSize ?? tank.crewSize;
				tank.tankType = args.tankType ?? tank.tankType;
				tank.range = args.range ?? tank.range;
				tank.speed = args.speed ?? tank.speed;
				tank.historicalNotes = args.historicalNotes ?? tank.historicalNotes;
				tank.image = args.image ?? tank.image;

				await tank.save();
				return tank;
			}
		},
		//Mutation to delete the tank
		deleteTank: {
			type: TankType,
			args: {
				id: { type: new GraphQLNonNull(GraphQLID) }
			},
			async resolve(parent, args) {
				const tank = await Tank.findByPk(args.id);
				if (!tank) {
					throw new Error('Tank not found');
				}
				await tank.destroy();
				return tank;
			}
		}
	}
});

//Create and Export GraphQL schema
module.exports = new GraphQLSchema({
	query: RootQuery,
	mutation: Mutation
});
