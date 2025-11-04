//Wait for the whole HTML-page to be loaded
document.addEventListener('DOMContentLoaded', () => {

	//Find key elements on the page
	const tankList = document.getElementById('tank-list');
	const addTankForm = document.getElementById('add-tank-form');
	const editModal = document.getElementById('edit-modal');
	const editTankForm = document.getElementById('edit-tank-form');
	const closeModalButton = document.querySelector('.close-button');

	// --- Function for processing GraphQL queries --- //
	const graphqlQuery = async (query, variables = {}) => {
		const response = await fetch('/graphql', {
			method: 'POST',
			headers: {
				'Content-Type': 'application/json',
			},
			body: JSON.stringify({ query, variables }),
		});
		return await response.json();
	};

	// --- Function for displaying tanks --- //
	const displayTanks = (tanks) => {
		tankList.innerHTML = ''; //Clear current list
		tanks.forEach(tank => {
			// Check if image is a full URL or just a filename
			const isUrl = /^https?:\/\//.test(tank.image);
			const imageSrc = isUrl ? tank.image : `/img/${tank.image}`;
			const fallbackImage = '/img/fallback.png';

			const tankCard = `
        <div class="tank-card" data-id="${tank.id}">
          <img src="${imageSrc}" alt="${tank.tankName}" class="tank-image" onerror="this.onerror=null; this.src='${fallbackImage}';">
        	<div class="tank-card-content">
						<h3>${tank.tankName}</h3>
						<p><strong>Country:</strong> ${tank.country}</p>
						<p><strong>Year:</strong> ${tank.yearIntroduced}</p>
						<p><strong>Type:</strong> ${tank.tankType}</p>
						<p><strong>Speed:</strong> ${tank.speed} km/h</p>
						<p><strong>Range:</strong> ${tank.range} km</p>
						<p><strong>Armor:</strong> ${tank.armorThickness} mm</p>
						<p><strong>Armament:</strong> ${tank.mainArmament}</p>
						<p><strong>Crew:</strong> ${tank.crewSize}</p>
						<p><em>${tank.historicalNotes}</em></p>
        	</div>
          <div class="tank-card-actions">
							<button class="edit-btn">Edit</button>
							<button class="delete-btn">Delete</button>
					</div>
        </div>
      `;
			tankList.innerHTML += tankCard;
		});
	};

	// --- Function for fetching tanks from the server --- //
	const fetchTanks = async () => {
		const query = `
      query {
        tanks {
					id
					tankName
					country
					yearIntroduced
					armorThickness
					mainArmament
					crewSize
					tankType
					range
					speed
					historicalNotes
					image
        }
      }
    `;
		const data = await graphqlQuery(query);
		if (data.data && data.data.tanks) {
			displayTanks(data.data.tanks);
		}
	};

	// --- Submit handler of adding tank form --- //
	addTankForm.addEventListener('submit', async (e) => {
		e.preventDefault(); // Prevent default behaviour of the form

		// Gather data from the form
		const tankName = document.getElementById('tank-name').value;
		const country = document.getElementById('country').value;
		const yearIntroduced = parseInt(document.getElementById('year-introduced').value);
		const armorThickness = parseInt(document.getElementById('armor').value);
		const mainArmament = document.getElementById('armament').value;
		const crewSize = parseInt(document.getElementById('crew-size').value);
		const tankType = document.getElementById('tank-type').value;
		const range = parseInt(document.getElementById('range').value);
		const speed = parseInt(document.getElementById('speed').value);
		const historicalNotes = document.getElementById('notes').value;
		const image = document.getElementById('image').value;

		// GraphQL mutation string
		const mutation = `
			mutation AddTank(
				$tankName: String!,
				$country: String,
				$yearIntroduced: Int,
				$armorThickness: Int,
				$mainArmament: String,
				$crewSize: Int,
				$tankType: String,
				$range: Int,
				$speed: Int,
				$historicalNotes: String,
				$image: String
			) {
				addTank(
					tankName: $tankName,
					country: $country,
					yearIntroduced: $yearIntroduced,
					armorThickness: $armorThickness,
					mainArmament: $mainArmament,
					crewSize: $crewSize,
					tankType: $tankType,
					range: $range,
					speed: $speed,
					historicalNotes: $historicalNotes,
					image: $image
				) {
					tankName
					country
					yearIntroduced
					armorThickness
					mainArmament
					crewSize
					tankType
					range
					speed
					historicalNotes
					image
				}
			}
		`;

		const variables = {
			tankName,
			country,
			yearIntroduced,
			armorThickness,
			mainArmament,
			crewSize,
			tankType,
			range,
			speed,
			historicalNotes,
			image
		};

		// Send mutation to the server
		const data = await graphqlQuery(mutation, variables);

		if (data.data && data.data.addTank) {
			console.log('Tank is added successfully:', data.data.addTank);
			fetchTanks(); // Update the list of tanks
			addTankForm.reset(); // Clear the form
		} else {
			console.error('Error adding tank:', data.errors);
		}
	});


	// --- Handler of buttons update and delete --- //
	tankList.addEventListener('click', (e) => {
		const target = e.target;
		const tankCard = target.closest('.tank-card');
		const tankId = tankCard.dataset.id;

		if (target.classList.contains('edit-btn')) {
			openEditModal(tankId);
		} else if (target.classList.contains('delete-btn')) {
			deleteTank(tankId);
		}
	});

	// --- Function of modal window edit --- //
	const openEditModal = async (tankId) => {
		const query = `
			query GetTank($id: ID!) {
				tank(id: $id) {
					id
					tankName
					country
					yearIntroduced
					armorThickness
					mainArmament
					crewSize
					tankType
					range
					speed
					historicalNotes
					image
				}
			}
		`;

		const variables = { id: tankId };
		const data = await graphqlQuery(query, variables);

		if (data.data && data.data.tank) {
			const tank = data.data.tank;

			// Use empty strings as fallback for missing values
			document.getElementById('edit-tank-id').value = tank.id;
			document.getElementById('edit-tank-name').value = tank.tankName ?? "";
			document.getElementById('edit-country').value = tank.country ?? "";
			document.getElementById('edit-year-introduced').value = tank.yearIntroduced ?? "";
			document.getElementById('edit-armor').value = tank.armorThickness ?? "";
			document.getElementById('edit-armament').value = tank.mainArmament ?? "";
			document.getElementById('edit-crew-size').value = tank.crewSize ?? "";
			document.getElementById('edit-tank-type').value = tank.tankType ?? "";
			document.getElementById('edit-range').value = tank.range ?? "";
			document.getElementById('edit-speed').value = tank.speed ?? "";
			document.getElementById('edit-notes').value = tank.historicalNotes ?? "";
			document.getElementById('edit-image').value = tank.image ?? "";

			editModal.style.display = 'block';
		} else {
			console.error('Failed to fetch tank data:', data.errors);
		}
	};

	const closeEditModal = () => {
		editModal.style.display = 'none';
	};

	closeModalButton.addEventListener('click', closeEditModal);
	window.addEventListener('mousedown', (e) => {
		if (e.target === editModal) {
			closeEditModal();
		}
	});

	// --- Submit handler of edit form --- //
	editTankForm.addEventListener('submit', async (e) => {
		e.preventDefault();

		const id = document.getElementById('edit-tank-id').value;
		const tankName = document.getElementById('edit-tank-name').value || "";
		const country = document.getElementById('edit-country').value || "";
		const yearIntroduced = parseInt(document.getElementById('edit-year-introduced').value) || null;
		const armorThickness = parseInt(document.getElementById('edit-armor').value) || null;
		const mainArmament = document.getElementById('edit-armament').value || "";
		const crewSize = parseInt(document.getElementById('edit-crew-size').value) || null;
		const tankType = document.getElementById('edit-tank-type').value || "";
		const range = parseInt(document.getElementById('edit-range').value) || null;
		const speed = parseInt(document.getElementById('edit-speed').value) || null;
		const historicalNotes = document.getElementById('edit-notes').value || "";
		const image = document.getElementById('edit-image').value || "";

		const mutation = `
			mutation UpdateTank(
				$id: ID!,
				$tankName: String!,
				$country: String,
				$yearIntroduced: Int,
				$armorThickness: Int,
				$mainArmament: String,
				$crewSize: Int,
				$tankType: String,
				$range: Int,
				$speed: Int,
				$historicalNotes: String,
				$image: String
			) {
				updateTank(
					id: $id,
					tankName: $tankName,
					country: $country,
					yearIntroduced: $yearIntroduced,
					armorThickness: $armorThickness,
					mainArmament: $mainArmament,
					crewSize: $crewSize,
					tankType: $tankType,
					range: $range,
					speed: $speed,
					historicalNotes: $historicalNotes,
					image: $image
				) {
					id
					tankName
				}
			}
		`;

		const variables = {
			id,
			tankName,
			country,
			yearIntroduced,
			armorThickness,
			mainArmament,
			crewSize,
			tankType,
			range,
			speed,
			historicalNotes,
			image
		};

		const data = await graphqlQuery(mutation, variables);

		if (data.data && data.data.updateTank) {
			console.log('Tank is updated successfully');
			closeEditModal();
			fetchTanks();
		} else {
			console.error('Error updating tank:', data.errors);
		}
	});

	// --- Function of tank deletion --- //
	const deleteTank = async (tankId) => {
		if (!confirm('Are you sure you want to delete this tank?')) {
			return;
		}

		const mutation = `
      mutation DeleteTank($id: ID!) {
        deleteTank(id: $id) {
          id
      	}
      }
    `;

		const variables = { id: tankId };

		const data = await graphqlQuery(mutation, variables);

		if (data.data && data.data.deleteTank) {
			console.log('Tank is deleted successfully');
			fetchTanks();
		} else {
			console.error('Error deleting tank:', data.errors);
		}
	};

	// --- Initial data load --- //
	fetchTanks();
});
