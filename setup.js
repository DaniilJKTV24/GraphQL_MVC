require('dotenv').config(); // Load env vars

const mysql = require('mysql2/promise');
const sequelize = require('./config/database');
const Tank = require('./models/tank');

//Array of tanks' data
const arrTanks = [
  {
    tankName: "Panzer IV",
    country: "Germany",
    yearIntroduced: 1937,
    armorThickness: 80,
    mainArmament: "75mm KwK 40 L/48",
    crewSize: 5,
    tankType: "Medium",
    range: 200,
    speed: 40,
    historicalNotes: "Widely used by Nazi Germany during WWII.",
    image: "panzer_iv.jpg"
  },
  {
    tankName: "M4 Sherman",
    country: "USA",
    yearIntroduced: 1942,
    armorThickness: 76,
    mainArmament: "75mm M3 gun",
    crewSize: 5,
    tankType: "Medium",
    range: 160,
    speed: 48,
    historicalNotes: "Mainstay of Allied armored forces in WWII.",
    image: "m4_sherman.jpg"
  },
  {
    tankName: "T-34",
    country: "Russia",
    yearIntroduced: 1940,
    armorThickness: 90,
    mainArmament: "76.2mm F-34 gun",
    crewSize: 4,
    tankType: "Medium",
    range: 300,
    speed: 55,
    historicalNotes: "Revolutionized tank design with sloped armor.",
    image: "t34.jpg"
  },
  {
    tankName: "Tiger I",
    country: "Germany",
    yearIntroduced: 1942,
    armorThickness: 120,
    mainArmament: "88mm KwK 36",
    crewSize: 5,
    tankType: "Heavy",
    range: 195,
    speed: 38,
    historicalNotes: "Feared for its firepower and armor.",
    image: "tiger_i.jpg"
  },
  {
    tankName: "Centurion Mk 3",
    country: "UK",
    yearIntroduced: 1948,
    armorThickness: 152,
    mainArmament: "20-pounder gun",
    crewSize: 4,
    tankType: "Medium",
    range: 250,
    speed: 35,
    historicalNotes: "One of the most successful post-WWII tanks.",
    image: "centurion_mk3.jpg"
  },
  {
    tankName: "Leclerc",
    country: "France",
    yearIntroduced: 1992,
    armorThickness: 120,
    mainArmament: "120mm smoothbore gun",
    crewSize: 3,
    tankType: "Main Battle Tank",
    range: 550,
    speed: 72,
    historicalNotes: "Advanced fire control and autoloader system.",
    image: "leclerc.jpg"
  },
  {
    tankName: "Merkava Mk IV",
    country: "Israel",
    yearIntroduced: 2004,
    armorThickness: 130,
    mainArmament: "120mm smoothbore gun",
    crewSize: 4,
    tankType: "Main Battle Tank",
    range: 500,
    speed: 64,
    historicalNotes: "Designed for crew protection and urban warfare.",
    image: "merkava_mk4.jpg"
  },
  {
    tankName: "Challenger 2",
    country: "UK",
    yearIntroduced: 1998,
    armorThickness: 120,
    mainArmament: "120mm rifled gun",
    crewSize: 4,
    tankType: "Main Battle Tank",
    range: 450,
    speed: 59,
    historicalNotes: "Known for its durability and accuracy.",
    image: "challenger_2.jpg"
  },
  {
    tankName: "M1 Abrams",
    country: "USA",
    yearIntroduced: 1980,
    armorThickness: 120,
    mainArmament: "120mm smoothbore gun",
    crewSize: 4,
    tankType: "Main Battle Tank",
    range: 426,
    speed: 67,
    historicalNotes: "Used extensively in modern U.S. operations.",
    image: "m1_abrams.jpg"
  },
  {
    tankName: "Type 99",
    country: "China",
    yearIntroduced: 2001,
    armorThickness: 100,
    mainArmament: "125mm smoothbore gun",
    crewSize: 3,
    tankType: "Main Battle Tank",
    range: 600,
    speed: 80,
    historicalNotes: "China's most advanced tank in active service.",
    image: "type_99.jpg"
  }
];

const {
  DB_NAME,
  DB_USER,
  DB_PASSWORD,
  DB_HOST
} = process.env;

const setupDatabase = async () => {
  try {
    // Step 1: Create the database if it doesn't exist
    const connection = await mysql.createConnection({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASSWORD
    });

    await connection.query(`CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\`;`);
    console.log(`Database '${DB_NAME}' created or already exists.`);
    await connection.end();

    // Step 2: Sync models and load data
    await sequelize.sync({ force: true });
    console.log('Tables created successfully.');

    await Tank.bulkCreate(arrTanks);
    console.log('Test data loaded successfully.');

  } catch (error) {
    console.error('Setup error:', error);
  } finally {
    await sequelize.close();
    console.log('Database connection closed.');
  }
};

setupDatabase();
