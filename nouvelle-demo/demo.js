(() => {
	const NOM = "et-si-on-demo-app";
	window.APP = {
		url: "demo:",
		nom: NOM
	};
	document.documentElement.lang = localStorage.getItem(NOM + "-langue") || document.documentElement.lang;
	const ANGLAIS = {
		"prenait un cours de céramique": "took a pottery class",
		"Un dimanche après-midi": "On a Sunday afternoon",
		"passait une journée au spa": "had a spa day",
		"Téléphones éteints": "Phones off",
		"apprenait à faire des pâtes": "learned to make pasta",
		"Farine partout, promis": "Flour everywhere, promise",
		"dînait sur un toit": "had dinner on a rooftop",
		"Dès les beaux jours": "As soon as it's warm",
		"dormait dans une cabane": "slept in a cabin",
		"Sans réseau": "No signal",
		"La Nuit Magnétique": "Magnetic Night",
		"23 h": "11 pm",
		"Hangar des Lilas. Techno et house jusqu'au matin.": "Lilac Hangar. Techno and house until morning.",
		"Les Amants d'Orion, opéra": "The Lovers of Orion, opera",
		"19 h 30": "7:30 pm",
		"Grand Théâtre des Brumes, 2 h 40.": "Grand Théâtre des Brumes, 2 hrs 40.",
		"Jazz à la bougie": "Candlelight jazz",
		"20 h": "8 pm",
		"Cave du Pont, 25 €.": "Cave du Pont, €25.",
		"Initiation à l'escalade": "Climbing for beginners",
		"11 h": "11 am",
		"Salle Granite, 1 h 30, chaussons prêtés.": "Granite climbing gym, 90 minutes, shoes included.",
		"Persan": "Persian",
		"Du mardi au samedi, environ 35 €.": "Tuesday to Saturday, around €35.",
		"Ouvert tous les soirs dès 18 h.": "Open every evening from 6 pm.",
		"Café et brioches": "Coffee and brioche",
		"De 8 h à 17 h.": "8 am to 5 pm.",
		"Le bouillon. On y retourne pour le bouillon.": "The broth. We're going back for the broth.",
		"Japonais": "Japanese",
		"Bar à rhum": "Rum bar",
		"Petit, arriver tôt.": "Tiny, get there early.",
		"Musée de la Lune": "Moon Museum",
		"Expo immersive": "Immersive exhibition",
		"Barcelone": "Barcelona",
		"Quatre jours, trois plages, un parapluie pour rien.": "Four days, three beaches, one pointless umbrella.",
		"Le Bal des Ombres": "The Shadow Ball",
		"Une nuit de techno dans un ancien entrepôt.": "A techno night in an old warehouse.",
		"Rando des trois étangs": "Three Ponds hike",
		"Un ballet au Théâtre des Ailes": "A ballet at the Théâtre des Ailes",
		"Le lac était froid. On y est allés quand même.": "The lake was cold. We went in anyway.",
		"Le petit-déj sur le ponton, sans parler, et c'était parfait.": "Breakfast on the jetty, not talking, and it was perfect.",
		"Les Canaries": "The Canaries",
		"Marcher sur un volcan, puis dormir au soleil.": "Walk on a volcano, then nap in the sun.",
		"Islande": "Iceland",
		"Pour les aurores.": "For the northern lights.",
		"Voler en parapente à deux": "Go paragliding, both of us",
		"Chacun avec un pilote, un matin sans vent.": "A pilot each, on a windless morning.",
		"Dîner dans un village de pêcheurs": "Dinner in a fishing village",
		"Regarder les étoiles en altitude": "Stargazing up high",
		"Prendre une polaire.": "Bring a fleece.",
		"Les vols": "Flights",
		"Maillot de bain": "Swimsuit",
		"Chaussures de marche": "Walking shoes",
		"louait un karaoké pour la soirée": "rented a karaoke room for the night",
		"Salle privée pour six, environ 12 € chacun": "Private room for six, around €12 each",
		"organisait un tournoi de pétanque": "held a pétanque tournament",
		"Les perdants paient l'apéro": "Losers buy the drinks",
		"descendait une rivière en rafting": "went white-water rafting",
		"Une demi-journée, casque obligatoire": "Half a day, helmet required",
		"Bowling des Étoiles": "Starlight Bowling",
		"Deux pistes réservées, on se retrouve devant.": "Two lanes booked, meet outside.",
		"Escape game Le Manoir oublié": "The Forgotten Manor escape room",
		"15 h": "3 pm",
		"Une heure pour sortir, équipe de six.": "One hour to get out, team of six.",
		"Pizza au feu de bois": "Wood-fired pizza",
		"Grande table sur réservation.": "Big table if you book.",
		"Bar et jeux d'arcade": "Bar and arcade games",
		"Dès 17 h, jetons au comptoir.": "From 5 pm, tokens at the bar.",
		"Prendre deux fois le poulpe.": "Order the octopus twice.",
		"Plats à partager": "Sharing plates",
		"Ski dans les Alpes": "Skiing in the Alps",
		"Six lits, trois raclettes, un seul qui sait skier.": "Six beds, three raclettes, one person who can ski.",
		"Une cabane en Norvège": "A cabin in Norway",
		"Sans réseau, avec un sauna.": "No signal, but a sauna.",
		"Descendre en luge de nuit": "Night sledging",
		"Lampe frontale conseillée.": "Head torch recommended.",
		"Raclette au refuge": "Raclette at the hut",
		"Les forfaits": "Ski passes",
		"Avant de partir, c'est moins cher.": "Cheaper before we leave.",
		"Gants et masque": "Gloves and goggles",
		"Lisbonne": "Lisbon",
		"Six dans un appart pour quatre. Personne n'a regretté.": "Six of us in a flat for four. No regrets.",
		"Festival des Grands Pins": "Tall Pines Festival",
		"On a perdu Sacha deux fois.": "We lost Sacha twice.",
		"Les 30 ans de Malo": "Malo's 30th",
		"Il a soufflé les bougies avant la fin de la chanson.": "He blew out the candles before the song ended.",
		"La playlist de Malo. Plus jamais.": "Malo's playlist. Never again.",
		"Le chalet": "The chalet",
		"Les billets de train": "Train tickets",
		"Les courses du premier soir": "First-night groceries",
		"L'appartement": "The flat",
		"Les 80 ans de Colette": "Colette's 80th birthday",
		"12 h 30": "12:30 pm",
		"Chez Paul, chacun apporte une photo.": "At Paul's, everyone brings a photo.",
		"apprenait la recette du gratin de Colette": "learned Colette's gratin recipe",
		"Elle dit « à l'œil » pour tout.": "She measures everything “by eye”.",
		"Cuisine de famille": "Family cooking",
		"Menu enfant, grand jardin.": "Kids' menu, big garden.",
		"Une maison en Bretagne": "A house in Brittany",
		"Trois générations, une seule salle de bain.": "Three generations, one bathroom.",
		"Pêcher des crabes à marée basse": "Catch crabs at low tide",
		"Goûter toutes les crêperies": "Try every crêperie",
		"Colette note sur dix.": "Colette marks them out of ten.",
		"Week-end en Bretagne": "Weekend in Brittany",
		"Il a fait beau. Personne ne nous croit.": "It was sunny. Nobody believes us.",
		"La cueillette aux champignons": "Mushroom picking",
		"Colette avait raison sur l'endroit.": "Colette was right about the spot.",
		"Cours de yoga": "Yoga class",
		"Apporter un tapis.": "Bring a mat.",
		"Atelier céramique": "Pottery workshop",
		"Deux heures, un bol à ramener.": "Two hours, one bowl to take home.",
		"courait un semi-marathon": "ran a half marathon",
		"Au printemps": "In spring",
		"Vinyles": "Vinyl records",
		"Copenhague": "Copenhagen",
		"Trois jours, un vélo, zéro programme.": "Three days, one bike, no plans.",
		"Danemark": "Denmark",
		"Louer un vélo dès la gare": "Rent a bike at the station",
		"Se baigner dans le port": "Swim in the harbour",
		"Même si elle est froide.": "Even if it's cold.",
		"Venise": "Venice",
		"Surprise pour Jade.": "A surprise for Jade.",
		"Italie": "Italy",
		"J'ai surtout trouvé la boulangerie.": "Mostly, I found the bakery.",
		"Plage": "Beach",
		"La bande": "The gang",
		"Famille": "Family",
		"Le foot": "Football",
		"Soirée jeux chez Malo": "Games night at Malo's",
		"Chacun apporte un jeu.": "Everyone brings a game.",
		"Portugais": "Portuguese",
		"Vue sur les toits": "Rooftop views",
		"Foot en salle": "Five-a-side",
		"Gymnase des Platanes, maillots clairs.": "Plane Tree sports hall, light shirts.",
		"20 h 30": "8:30 pm",
		"19 h": "7 pm",
		"18 h": "6 pm",
		"allait au stade tous les quatre": "went to the stadium, all four of us",
		"Virage nord, écharpe obligatoire": "North stand, scarves required",
		"Malo conduit le scooter. On a peur.": "Malo is driving the scooter. We're scared.",
		"Le marché, tôt le matin": "The market, early in the morning",
		"Expo Lumières de nuit": "Night Lights exhibition",
		"Halle aux Reflets, entrée libre.": "Hall of Reflections, free entry.",
		"Bretagne": "Brittany",
		"Crêpes": "Crêpes",
		"Poisson": "Fish",
		"Cidre": "Cider",
		"Plage des Goélands": "Seagull Beach",
		"Plage du Petit Nid": "Little Nest Beach",
		"Balade": "Walk",
		"Sentier des Bruyères": "Heather Trail",
		"Pâtes fraîches": "Fresh pasta",
		"Glaces": "Ice cream",
		"Pistes réservées pour 20 h !": "Lanes booked for 8 pm!",
		"Top. On mange avant ou après ?": "Great. Do we eat before or after?",
		"Après, sinon je perds encore.": "After, or I'll lose again.",
		"J'arrive directement du boulot, gardez-moi des chaussures en 38": "Coming straight from work, save me some size 5 shoes",
		"Je prends la voiture, il reste trois places": "I'm driving, three seats left",
		"J'ai versé l'acompte du chalet": "I've paid the deposit for the chalet",
		"Qui loue des skis sur place ?": "Who's hiring skis there?",
		"Moi. Et un casque.": "Me. And a helmet.",
		"Billets de train pris, je les ai mis dans les comptes": "Train tickets booked, I've added them to the shared costs",
		"On cale une date ? Mettez toutes celles qui vous vont.": "Shall we pick a date? Tick all the ones that work.",
		"On y va en métro, on rentre au lever du jour": "We take the metro there and come back at sunrise",
		"Deal. Baskets obligatoires.": "Deal. Trainers only.",
		"J'ai mon permis scooter depuis hier": "I got my scooter licence yesterday",
		"C'est exactement ce qui m'inquiète": "That's exactly what worries me",
		"Il nous manque un gardien. Tom ?": "We need a goalkeeper. Tom?",
		"Encore moi…": "Me again…",
		"Samedi soir": "Saturday night",
		"On sort samedi ? J'ai envie d'un endroit bruyant.": "Going out on Saturday? I want somewhere loud.",
		"Je propose l'arcade, revanche au flipper": "I say arcade, pinball rematch",
		"Karaoké Paillettes": "Glitter Karaoke",
		"Karaoké": "Karaoke",
		"Carrément !": "Absolutely!",
		"Je suis là.": "I'm in.",
		"Bonne idée": "Good idea",
		"Haha, vendu": "Haha, sold",
		"Je préviens les autres": "I'll tell the others",
		"Trop hâte": "Can't wait",
		"Moi": "Me",
		"À deux": "À deux",
		"Au printemps, pour les cerisiers.": "In spring, for the cherry blossom.",
		"Vingt kilomètres à pied par jour. Et des bagels.": "Twenty kilometres on foot a day. And bagels.",
		"Japon": "Japan"
	};
	(() => {
		// Le monde de la démo : des gens, des groupes et des souvenirs inventés. Aucune donnée réelle.
		// « @12 » veut dire « dans 12 jours », « @-3 » « il y a 3 jours ». Les textes sont traduits par anglais.json.
		// Les personnes s'écrivent avec une lettre : a est la personne qui regarde la démo.
		const GENS = {
			a: "Léo",
			b: "Jade",
			c: "Malo",
			d: "Inès",
			e: "Sacha",
			f: "Zoé",
			g: "Colette",
			h: "Paul",
			k: "Karim",
			t: "Tom",
			n: "Nina"
		};
		const ESPACES = {
			solo: {
				genre: "solo",
				nom: "Moi",
				m: "a"
			},
			deux: {
				genre: "deux",
				nom: "À deux",
				m: "ab"
			},
			bande: {
				genre: "groupe",
				nom: "La bande",
				m: "abcdef"
			},
			famille: {
				genre: "groupe",
				nom: "Famille",
				m: "abgh",
				par: "h"
			},
			foot: {
				genre: "groupe",
				nom: "Le foot",
				m: "actk",
				par: "k"
			},
			// un moment ouvert à quelques-uns, sans créer de groupe
			jazz: {
				genre: "evenement",
				m: "ad",
				rep: {
					a: "oui",
					d: "oui"
				}
			},
			rome: {
				genre: "evenement",
				m: "ac",
				rep: {
					a: "oui",
					c: "oui"
				}
			},
			expo: {
				genre: "evenement",
				m: "fa",
				par: "f",
				rep: { f: "oui" }
			},
			porto: {
				genre: "evenement",
				m: "af",
				rep: {
					a: "oui",
					f: "oui"
				},
				droit: { f: "photos" }
			}
		};
		const AMIS = "cdefk";
		// ---- Les photos : Unsplash, libres d'utilisation
		const PHOTOS = {
			breizh0: "1648027698518-c3437259a0af",
			breizh1: "1730233447605-4abc60ae11ee",
			breizh2: "1648544794246-4aec3ab41c50",
			champi0: "1725596188062-10eef4011502",
			champi1: "1632126145159-f95a3c97f99a",
			champi2: "1636750423273-a273b88bbd66",
			lisbonne0: "1653580978823-2f087049fa04",
			lisbonne1: "1672928838827-55ac5492809a",
			lisbonne2: "1657416808556-af9605b039f4",
			lisbonne3: "1507496214531-ff4d0f45a58d",
			lisbonne4: "1716407830582-4571ce70316a",
			lisbonne5: "1550707419-692027141fed",
			lisbonne6: "1539438370752-e51c9d0a3007",
			lisbonne7: "1716407830593-4039ce4323ea",
			lisbonne8: "1548707309-23edbbbbd84c",
			lisbonne9: "1725459573373-8507d6609e5b",
			lisbonne10: "1666203060754-d3eb97517d51",
			lisbonne11: "1784643457762-5ede4d40d856",
			pins0: "1611244806964-91d204d4a2a7",
			pins1: "1619229667009-e7e51684e8e6",
			pins2: "1529182856268-587c45053e0f",
			anniv0: "1611522499193-84baf098acf4",
			anniv1: "1607482369189-a53b6e71fa48",
			anniv2: "1575310866542-778bdb501c4e",
			bivouac0: "1537565266759-34bbc16be345",
			bivouac1: "1601352209716-978486b0da4b",
			bivouac2: "1565674484371-a90094649d30",
			barcelone0: "1684022201952-7d3b7d99a708",
			barcelone1: "1464730282481-19bd52679224",
			barcelone2: "1750346241283-c9c7e8cedeb3",
			barcelone3: "1571075051678-26c06e5a69cd",
			barcelone4: "1571394086868-fdfc3dc6571c",
			barcelone5: "1571075051375-6e9bf51b8b74",
			barcelone6: "1534001265532-393289eb8ed3",
			barcelone7: "1767363336267-9f3a549da4cb",
			barcelone8: "1590758351375-6a95b47f98d3",
			barcelone9: "1599484233778-5bdc6b69bbe3",
			barcelone10: "1464790719320-516ecd75af6c",
			barcelone11: "1461937995729-a2e442122d18",
			bal0: "1544785316-6e58aed68a50",
			bal1: "1720623784273-f9388b9aa535",
			bal2: "1545128485-c400e7702796",
			rando0: "1629316583544-7d83debbc4ad",
			rando1: "1630626883157-ee79a00218ae",
			rando2: "1567921994797-6339b4505530",
			cygnes0: "1514306191717-452ec28c7814",
			annecy0: "1590274853934-90bff4d9ba9e",
			annecy1: "1773370006861-7a1ba06d006f",
			annecy2: "1758296265868-a2221c85992e",
			annecy3: "1772880186259-13a9302d88d5",
			annecy4: "1590927693933-02f33d882884",
			annecy5: "1691568809118-662c88b63862",
			annecy6: "1609191508310-4edf2ec20c57",
			annecy7: "1618320892478-99cbf91b3c5b",
			annecy8: "1758121337866-77aa5f410732",
			annecy9: "1682172059133-742182886521",
			annecy10: "1564680219020-5bfe5ebc3807",
			annecy11: "1610907083431-d36d8947c8e2"
		};
		// ---- Ce qui est rangé : [espace, clé, contenu]
		const EXEMPLES = [
			// Moi, tout seul
			[
				"solo",
				"envies/yoga",
				{
					court: "Cours de yoga",
					detail: "Apporter un tapis.",
					date: "@8",
					heure: "19 h",
					reserve: "1"
				}
			],
			[
				"solo",
				"envies/potier",
				{
					court: "Atelier céramique",
					detail: "Deux heures, un bol à ramener.",
					date: "@16",
					heure: "15 h",
					reserve: "1"
				}
			],
			[
				"solo",
				"envies/s0",
				{
					titre: "apprenait à faire des pâtes",
					detail: "Farine partout, promis"
				}
			],
			[
				"solo",
				"envies/s1",
				{
					titre: "courait un semi-marathon",
					detail: "Au printemps"
				}
			],
			[
				"solo",
				"restos/hibou",
				{
					nom: "Café Hibou",
					etat: "envie",
					type: "cafe",
					cuisine: "Café et brioches",
					lieu: "8 rue du Hibou, 75018 Paris",
					infos: "De 8 h à 17 h."
				}
			],
			[
				"solo",
				"restos/disques",
				{
					nom: "Disques Panorama",
					etat: "envie",
					type: "culture",
					cuisine: "Vinyles",
					lieu: "15 rue des Platines, 75011 Paris"
				}
			],
			[
				"solo",
				"voyages/copenhague",
				{
					nom: "Copenhague",
					mot: "Trois jours, un vélo, zéro programme.",
					depart: "@58",
					retour: "@61",
					lieu: "Danemark",
					ordre: 1
				}
			],
			[
				"solo",
				"etapes/k0",
				{
					voyage: "copenhague",
					type: "faire",
					texte: "Louer un vélo dès la gare",
					ordre: 0
				}
			],
			[
				"solo",
				"etapes/k1",
				{
					voyage: "copenhague",
					type: "faire",
					texte: "Se baigner dans le port",
					detail: "Même si elle est froide.",
					ordre: 1
				}
			],
			[
				"solo",
				"etapes/k2",
				{
					voyage: "copenhague",
					type: "resa",
					texte: "Les vols",
					ordre: 2
				}
			],
			[
				"solo",
				"voyages/venise",
				{
					nom: "Venise",
					mot: "Surprise pour Jade.",
					depart: "@96",
					retour: "@99",
					lieu: "Italie",
					cote: 1,
					ordre: 2
				}
			],
			[
				"solo",
				"voyages/kyoto",
				{
					nom: "Kyoto",
					mot: "Au printemps, pour les cerisiers.",
					lieu: "Japon",
					ordre: 3
				}
			],
			[
				"solo",
				"souvenirs/newyork",
				{
					titre: "New York",
					lieu: "New York",
					date: "@-262",
					fin: "@-257",
					mot: "Vingt kilomètres à pied par jour. Et des bagels.",
					jours: 6
				}
			],
			[
				"solo",
				"souvenirs/rando",
				{
					titre: "Rando des trois étangs",
					date: "@-46",
					mot: "J'ai surtout trouvé la boulangerie.",
					ph: ["rando", 3]
				}
			],
			[
				"solo",
				"restos/rhum",
				{
					nom: "Le Petit Rhum",
					etat: "fait",
					type: "bar",
					cuisine: "Bar à rhum",
					lieu: "40 rue des Voiles, 75010 Paris",
					date: "@-24",
					infos: "Petit, arriver tôt."
				}
			],
			// À deux, avec Jade
			[
				"deux",
				"envies/nuit",
				{
					court: "La Nuit Magnétique",
					detail: "Hangar des Lilas. Techno et house jusqu'au matin.",
					date: "@6",
					heure: "23 h",
					reserve: "1"
				}
			],
			[
				"deux",
				"envies/opera",
				{
					court: "Les Amants d'Orion, opéra",
					detail: "Grand Théâtre des Brumes, 2 h 40.",
					date: "@33",
					heure: "19 h 30",
					reserve: "1"
				}
			],
			[
				"deux",
				"envies/grimpe",
				{
					court: "Initiation à l'escalade",
					detail: "Salle Granite, 1 h 30, chaussons prêtés.",
					date: "@61",
					heure: "11 h"
				}
			],
			[
				"deux",
				"envies/e0",
				{
					titre: "prenait un cours de céramique",
					detail: "Un dimanche après-midi"
				}
			],
			[
				"deux",
				"envies/e1",
				{
					titre: "passait une journée au spa",
					detail: "Téléphones éteints"
				}
			],
			[
				"deux",
				"envies/e5",
				{
					titre: "dînait sur un toit",
					detail: "Dès les beaux jours"
				}
			],
			[
				"deux",
				"envies/e7",
				{
					titre: "dormait dans une cabane",
					detail: "Sans réseau"
				}
			],
			[
				"deux",
				"restos/safran",
				{
					nom: "Maison Safran",
					etat: "envie",
					type: "resto",
					cuisine: "Persan",
					lieu: "12 rue des Figuiers, 75011 Paris",
					infos: "Du mardi au samedi, environ 35 €."
				}
			],
			[
				"deux",
				"restos/comete",
				{
					nom: "Bar Comète",
					etat: "envie",
					type: "bar",
					cuisine: "Cocktails",
					lieu: "31 rue de la Lune, 75002 Paris",
					infos: "Ouvert tous les soirs dès 18 h."
				}
			],
			[
				"deux",
				"restos/nori",
				{
					nom: "Nori & Fils",
					etat: "fait",
					type: "resto",
					cuisine: "Japonais",
					lieu: "17 rue des Nuages, 75009 Paris",
					date: "@-8",
					mot: "Le bouillon. On y retourne pour le bouillon."
				}
			],
			[
				"deux",
				"restos/lune",
				{
					nom: "Musée de la Lune",
					etat: "fait",
					type: "culture",
					cuisine: "Expo immersive",
					lieu: "1 allée des Astres, 75014 Paris",
					date: "@-52"
				}
			],
			[
				"deux",
				"voyages/canaries",
				{
					nom: "Les Canaries",
					mot: "Marcher sur un volcan, puis dormir au soleil.",
					depart: "@74",
					retour: "@80",
					ordre: 1
				}
			],
			[
				"deux",
				"voyages/islande",
				{
					nom: "Islande",
					mot: "Pour les aurores.",
					ordre: 2
				}
			],
			[
				"deux",
				"etapes/s0",
				{
					voyage: "canaries",
					type: "faire",
					texte: "Voler en parapente à deux",
					detail: "Chacun avec un pilote, un matin sans vent.",
					ordre: 0
				}
			],
			[
				"deux",
				"etapes/s1",
				{
					voyage: "canaries",
					type: "faire",
					texte: "Dîner dans un village de pêcheurs",
					ordre: 1
				}
			],
			[
				"deux",
				"etapes/s2",
				{
					voyage: "canaries",
					type: "faire",
					texte: "Regarder les étoiles en altitude",
					detail: "Prendre une polaire.",
					ordre: 2
				}
			],
			[
				"deux",
				"etapes/s3",
				{
					voyage: "canaries",
					type: "resa",
					texte: "Les vols",
					ok: true,
					ordre: 3
				}
			],
			[
				"deux",
				"etapes/s4",
				{
					voyage: "canaries",
					type: "valise",
					texte: "Maillot de bain",
					ordre: 4
				}
			],
			[
				"deux",
				"etapes/s5",
				{
					voyage: "canaries",
					type: "valise",
					texte: "Chaussures de marche",
					ordre: 5
				}
			],
			[
				"deux",
				"souvenirs/barcelone",
				{
					titre: "Barcelone",
					lieu: "Barcelone",
					date: "@-34",
					fin: "@-31",
					mot: "Quatre jours, trois plages, un parapluie pour rien.",
					ph: [
						"barcelone",
						12,
						8
					],
					jours: 4
				}
			],
			[
				"deux",
				"restos/b0",
				{
					nom: "Bodega Mirador",
					etat: "fait",
					type: "resto",
					cuisine: "Tapas",
					lieu: "Barcelone",
					date: "@-34",
					souv: "barcelone"
				}
			],
			[
				"deux",
				"restos/b1",
				{
					nom: "Casa Limón",
					etat: "fait",
					type: "resto",
					cuisine: "Paella",
					lieu: "Barcelone",
					date: "@-33",
					souv: "barcelone"
				}
			],
			[
				"deux",
				"restos/b2",
				{
					nom: "Bar Azulejo",
					etat: "fait",
					type: "bar",
					cuisine: "Vermouth",
					lieu: "Barcelone",
					date: "@-33",
					souv: "barcelone"
				}
			],
			[
				"deux",
				"restos/b3",
				{
					nom: "Playa Estrella",
					etat: "fait",
					type: "autre",
					cuisine: "Plage",
					lieu: "Barcelone",
					date: "@-32",
					souv: "barcelone"
				}
			],
			[
				"deux",
				"restos/b4",
				{
					nom: "Sala Órbita",
					etat: "fait",
					type: "club",
					cuisine: "House",
					lieu: "Barcelone",
					date: "@-32",
					souv: "barcelone"
				}
			],
			[
				"deux",
				"restos/b5",
				{
					nom: "Forn Dolç",
					etat: "fait",
					type: "cafe",
					cuisine: "Café et brioches",
					lieu: "Barcelone",
					date: "@-31",
					souv: "barcelone"
				}
			],
			[
				"deux",
				"souvenirs/annecy",
				{
					titre: "Annecy",
					lieu: "Annecy",
					date: "@-88",
					fin: "@-86",
					mot: "Le lac était froid. On y est allés quand même.",
					ph: [
						"annecy",
						12,
						4
					],
					jours: 3
				}
			],
			[
				"deux",
				"souvenirs/cygnes",
				{
					titre: "Un ballet au Théâtre des Ailes",
					date: "@-63",
					ph: ["cygnes", 1]
				}
			],
			[
				"deux",
				"phrases/annecy--a",
				{
					souv: "annecy",
					qui: "a",
					texte: "Le petit-déj sur le ponton, sans parler, et c'était parfait."
				}
			],
			// La bande
			[
				"bande",
				"envies/bowling",
				{
					court: "Bowling des Étoiles",
					detail: "Deux pistes réservées, on se retrouve devant.",
					date: "@3",
					heure: "20 h",
					reserve: "1"
				}
			],
			[
				"bande",
				"envies/manoir",
				{
					court: "Escape game Le Manoir oublié",
					detail: "Une heure pour sortir, équipe de six.",
					date: "@20",
					heure: "15 h"
				}
			],
			[
				"bande",
				"envies/jeux",
				{
					court: "Soirée jeux chez Malo",
					detail: "Chacun apporte un jeu.",
					choisi: 1
				}
			],
			[
				"bande",
				"envies/g0",
				{
					titre: "louait un karaoké pour la soirée",
					detail: "Salle privée pour six, environ 12 € chacun"
				}
			],
			[
				"bande",
				"envies/g1",
				{
					titre: "organisait un tournoi de pétanque",
					detail: "Les perdants paient l'apéro"
				}
			],
			[
				"bande",
				"envies/g2",
				{
					titre: "descendait une rivière en rafting",
					detail: "Une demi-journée, casque obligatoire"
				}
			],
			[
				"bande",
				"restos/volcan",
				{
					nom: "Pizzeria Volcan",
					etat: "envie",
					type: "resto",
					cuisine: "Pizza au feu de bois",
					lieu: "22 rue des Cendres, 75011 Paris",
					infos: "Grande table sur réservation."
				}
			],
			[
				"bande",
				"restos/flipper",
				{
					nom: "Le Flipper",
					etat: "envie",
					type: "bar",
					cuisine: "Bar et jeux d'arcade",
					lieu: "5 passage des Billes, 75010 Paris",
					infos: "Dès 17 h, jetons au comptoir."
				}
			],
			[
				"bande",
				"restos/tablee",
				{
					nom: "La Grande Tablée",
					etat: "fait",
					type: "resto",
					cuisine: "Plats à partager",
					lieu: "14 rue du Banquet, 75020 Paris",
					date: "@-20",
					mot: "Prendre deux fois le poulpe."
				}
			],
			[
				"bande",
				"voyages/ski",
				{
					nom: "Ski dans les Alpes",
					mot: "Six lits, trois raclettes, un seul qui sait skier.",
					depart: "@40",
					retour: "@46",
					lieu: "Chalet des Trois Marmottes",
					ordre: 1
				}
			],
			[
				"bande",
				"voyages/cabane",
				{
					nom: "Une cabane en Norvège",
					mot: "Sans réseau, avec un sauna.",
					ordre: 2
				}
			],
			[
				"bande",
				"etapes/g0",
				{
					voyage: "ski",
					type: "faire",
					texte: "Descendre en luge de nuit",
					detail: "Lampe frontale conseillée.",
					ordre: 0
				}
			],
			[
				"bande",
				"etapes/g1",
				{
					voyage: "ski",
					type: "faire",
					texte: "Raclette au refuge",
					ordre: 1
				}
			],
			[
				"bande",
				"etapes/g2",
				{
					voyage: "ski",
					type: "resa",
					texte: "Les forfaits",
					detail: "Avant de partir, c'est moins cher.",
					ordre: 2
				}
			],
			[
				"bande",
				"etapes/g4",
				{
					voyage: "ski",
					type: "valise",
					texte: "Gants et masque",
					ordre: 4
				}
			],
			[
				"bande",
				"depenses/d0",
				{
					sur: "ski",
					quoi: "Le chalet",
					montant: 108e3,
					par: "c",
					pour: "abcdef"
				}
			],
			[
				"bande",
				"depenses/d1",
				{
					sur: "ski",
					quoi: "Les billets de train",
					montant: 53400,
					par: "a",
					pour: "abcdef"
				}
			],
			[
				"bande",
				"depenses/d3",
				{
					sur: "ski",
					quoi: "Les courses du premier soir",
					montant: 9660,
					par: "d",
					pour: "abcdef"
				}
			],
			[
				"bande",
				"souvenirs/lisbonne",
				{
					titre: "Lisbonne",
					lieu: "Lisbonne",
					date: "@-75",
					fin: "@-72",
					mot: "Six dans un appart pour quatre. Personne n'a regretté.",
					ph: [
						"lisbonne",
						12,
						5
					],
					jours: 4
				}
			],
			[
				"bande",
				"restos/l0",
				{
					nom: "Tasca do Farol",
					etat: "fait",
					type: "resto",
					cuisine: "Portugais",
					lieu: "Lisbonne",
					date: "@-75",
					souv: "lisbonne"
				}
			],
			[
				"bande",
				"restos/l1",
				{
					nom: "Miradouro Bar",
					etat: "fait",
					type: "bar",
					cuisine: "Vue sur les toits",
					lieu: "Lisbonne",
					date: "@-74",
					souv: "lisbonne"
				}
			],
			[
				"bande",
				"restos/l2",
				{
					nom: "Praia Dourada",
					etat: "fait",
					type: "autre",
					cuisine: "Plage",
					lieu: "Lisbonne",
					date: "@-73",
					souv: "lisbonne"
				}
			],
			[
				"bande",
				"restos/l3",
				{
					nom: "Armazém 12",
					etat: "fait",
					type: "club",
					cuisine: "Techno",
					lieu: "Lisbonne",
					date: "@-73",
					souv: "lisbonne"
				}
			],
			[
				"bande",
				"souvenirs/pins",
				{
					titre: "Festival des Grands Pins",
					date: "@-118",
					fin: "@-117",
					mot: "On a perdu Sacha deux fois.",
					ph: ["pins", 3]
				}
			],
			[
				"bande",
				"souvenirs/anniv",
				{
					titre: "Les 30 ans de Malo",
					date: "@-28",
					mot: "Il a soufflé les bougies avant la fin de la chanson.",
					ph: ["anniv", 3]
				}
			],
			[
				"bande",
				"phrases/anniv--e",
				{
					souv: "anniv",
					qui: "e",
					texte: "La playlist de Malo. Plus jamais."
				}
			],
			// La famille
			[
				"famille",
				"envies/mamie",
				{
					court: "Les 80 ans de Colette",
					detail: "Chez Paul, chacun apporte une photo.",
					date: "@11",
					heure: "12 h 30",
					reserve: "1"
				}
			],
			[
				"famille",
				"envies/f0",
				{
					titre: "apprenait la recette du gratin de Colette",
					detail: "Elle dit « à l'œil » pour tout."
				}
			],
			[
				"famille",
				"restos/moulin",
				{
					nom: "L'Auberge du Moulin",
					etat: "envie",
					type: "resto",
					cuisine: "Cuisine de famille",
					lieu: "1 chemin du Moulin, 78000 Versailles",
					infos: "Menu enfant, grand jardin."
				}
			],
			[
				"famille",
				"voyages/breizh",
				{
					nom: "Une maison en Bretagne",
					mot: "Trois générations, une seule salle de bain.",
					depart: "@112",
					retour: "@119",
					lieu: "Port des Embruns",
					ordre: 1
				}
			],
			[
				"famille",
				"etapes/f0",
				{
					voyage: "breizh",
					type: "faire",
					texte: "Pêcher des crabes à marée basse",
					ordre: 0
				}
			],
			[
				"famille",
				"etapes/f1",
				{
					voyage: "breizh",
					type: "faire",
					texte: "Goûter toutes les crêperies",
					detail: "Colette note sur dix.",
					ordre: 1
				}
			],
			[
				"famille",
				"souvenirs/champi",
				{
					titre: "La cueillette aux champignons",
					date: "@-67",
					mot: "Colette avait raison sur l'endroit.",
					ph: ["champi", 3]
				}
			],
			// Le foot
			[
				"foot",
				"envies/five",
				{
					court: "Foot en salle",
					detail: "Gymnase des Platanes, maillots clairs.",
					date: "@4",
					heure: "20 h 30",
					reserve: "1"
				}
			],
			[
				"foot",
				"envies/stade",
				{
					titre: "allait au stade tous les quatre",
					detail: "Virage nord, écharpe obligatoire"
				}
			],
			// Avec un seul ami, sans créer de groupe
			[
				"jazz",
				"envies/jazz",
				{
					court: "Jazz à la bougie",
					detail: "Cave du Pont, 25 €.",
					date: "@13",
					heure: "20 h",
					reserve: "1"
				}
			],
			[
				"rome",
				"voyages/rome",
				{
					nom: "Rome",
					mot: "Malo conduit le scooter. On a peur.",
					depart: "@27",
					retour: "@30",
					lieu: "Italie",
					ordre: 1
				}
			],
			[
				"rome",
				"etapes/r0",
				{
					voyage: "rome",
					type: "faire",
					texte: "Le marché, tôt le matin",
					ordre: 0
				}
			],
			[
				"rome",
				"etapes/r1",
				{
					voyage: "rome",
					type: "resa",
					texte: "L'appartement",
					ok: true,
					ordre: 1
				}
			],
			[
				"expo",
				"envies/expo",
				{
					court: "Expo Lumières de nuit",
					detail: "Halle aux Reflets, entrée libre.",
					date: "@9",
					heure: "18 h"
				}
			],
			[
				"porto",
				"souvenirs/bal",
				{
					titre: "Le Bal des Ombres",
					lieu: "Entrepôt Nord",
					date: "@-15",
					ph: ["bal", 3],
					infos: "Une nuit de techno dans un ancien entrepôt."
				}
			]
		];
		// Qui a mis un cœur sur quoi
		const COEURS = "e0:b,e1:ab,e5:ab,e7:b,safran:ab,comete:b,grimpe:b,g0:acdef,g1:bcd,g2:ce,volcan:cdf,flipper:abcef,manoir:bcde,f0:abh,moulin:bgh,stade:kt,nori-retour:ab,tablee-retour:abcd,b1-retour:ab,b4-retour:b,l1-retour:abcf,idee-s0:ab,idee-s2:b,idee-g0:bcd,idee-g1:acdef,idee-r0:c";
		// ---- Un souvenir qu'Inès vient de partager avec moi
		const RECU = {
			de: "d",
			contenu: {
				titre: "Week-end en Bretagne",
				lieu: "Bretagne",
				date: "@-56",
				fin: "@-54",
				mot: "Il a fait beau. Personne ne nous croit.",
				ph: ["breizh", 3]
			},
			adresses: [
				{
					nom: "Crêperie des Embruns",
					type: "resto",
					cuisine: "Crêpes",
					lieu: "Port des Embruns"
				},
				{
					nom: "La Table du Phare",
					type: "resto",
					cuisine: "Poisson",
					lieu: "Port des Embruns"
				},
				{
					nom: "Le Bar du Ponton",
					type: "bar",
					cuisine: "Cidre",
					lieu: "Port des Embruns"
				},
				{
					nom: "Plage des Goélands",
					type: "autre",
					cuisine: "Plage",
					lieu: "Port des Embruns"
				},
				{
					nom: "Plage du Petit Nid",
					type: "autre",
					cuisine: "Plage",
					lieu: "Port des Embruns"
				},
				{
					nom: "Sentier des Bruyères",
					type: "nature",
					cuisine: "Balade",
					lieu: "Port des Embruns"
				}
			]
		};
		// ---- Les adresses que Zoé montre à ses amis
		const CARTES = [{
			de: "f",
			ville: "Rome",
			lieux: [
				{
					nom: "Trattoria Tre Gatti",
					type: "resto",
					cuisine: "Pâtes fraîches",
					lieu: "Rome",
					fav: true
				},
				{
					nom: "Forno Aurora",
					type: "cafe",
					cuisine: "Café et brioches",
					lieu: "Rome"
				},
				{
					nom: "Bar Lucciola",
					type: "bar",
					cuisine: "Spritz",
					lieu: "Rome",
					fav: true
				},
				{
					nom: "Gelateria Luna",
					type: "resto",
					cuisine: "Glaces",
					lieu: "Rome"
				},
				{
					nom: "Club Vesuvio",
					type: "club",
					cuisine: "Disco",
					lieu: "Rome"
				}
			]
		}];
		// ---- Les discussions : [qui, texte, il y a combien de minutes, réactions]
		const DISCUSSIONS = {
			"envies/bowling": {
				neufs: 2,
				m: [
					[
						"c",
						"Pistes réservées pour 20 h !",
						1500,
						{
							a: "bravo",
							d: "bravo"
						}
					],
					[
						"a",
						"Top. On mange avant ou après ?",
						1490
					],
					[
						"f",
						"Après, sinon je perds encore.",
						1485,
						{
							c: "rire",
							a: "rire"
						}
					],
					[
						"d",
						"J'arrive directement du boulot, gardez-moi des chaussures en 38",
						42
					],
					[
						"e",
						"Je prends la voiture, il reste trois places",
						12
					]
				]
			},
			"voyages/ski": {
				neufs: 0,
				m: [
					[
						"c",
						"J'ai versé l'acompte du chalet",
						5800,
						{
							a: "bravo",
							b: "coeur"
						}
					],
					[
						"b",
						"Qui loue des skis sur place ?",
						5700
					],
					[
						"e",
						"Moi. Et un casque.",
						5690,
						{ f: "rire" }
					],
					[
						"a",
						"Billets de train pris, je les ai mis dans les comptes",
						2900,
						{
							c: "coeur",
							d: "coeur"
						}
					]
				]
			},
			"envies/jeux": {
				neufs: 1,
				m: [[
					"c",
					"On cale une date ? Mettez toutes celles qui vous vont.",
					300
				]],
				dates: [
					{
						jour: "@7",
						heure: "20:00",
						par: "c",
						v: "cde"
					},
					{
						jour: "@8",
						heure: "20:00",
						par: "c",
						v: "bcdef"
					},
					{
						jour: "@14",
						heure: "19:30",
						par: "d",
						v: "df"
					}
				]
			},
			"envies/nuit": {
				neufs: 0,
				m: [[
					"b",
					"On y va en métro, on rentre au lever du jour",
					700,
					{ a: "coeur" }
				], [
					"a",
					"Deal. Baskets obligatoires.",
					690
				]]
			},
			"voyages/rome": {
				neufs: 0,
				m: [[
					"c",
					"J'ai mon permis scooter depuis hier",
					900,
					{ a: "oh" }
				], [
					"a",
					"C'est exactement ce qui m'inquiète",
					890,
					{ c: "rire" }
				]]
			},
			"envies/five": {
				neufs: 1,
				m: [[
					"k",
					"Il nous manque un gardien. Tom ?",
					200
				], [
					"t",
					"Encore moi…",
					190,
					{
						a: "rire",
						k: "rire"
					}
				]]
			}
		};
		// ---- Un salon « On fait quoi ? » en cours : il ne manque que ma voix et celle de Zoé
		const SALON = {
			titre: "Samedi soir",
			de: "d",
			m: "dabcf",
			lieux: [
				{
					par: "d",
					nom: "Pizzeria Volcan",
					ou: "Paris 11e",
					sorte: "resto",
					cuisine: "Pizza au feu de bois",
					v: "d"
				},
				{
					par: "c",
					nom: "Le Flipper",
					ou: "Paris 10e",
					sorte: "bar",
					cuisine: "Bar et jeux d'arcade",
					v: "bc"
				},
				{
					par: "b",
					nom: "Karaoké Paillettes",
					ou: "Paris 2e",
					sorte: "autre",
					cuisine: "Karaoké",
					d: "karaoke",
					v: ""
				}
			],
			textes: [[
				"d",
				"On sort samedi ? J'ai envie d'un endroit bruyant.",
				130
			], [
				"c",
				"Je propose l'arcade, revanche au flipper",
				95,
				{ b: "rire" }
			]]
		};
		// ---- Ce que répondent les amis, à tour de rôle
		const REPONSES = [
			"Carrément !",
			"Je suis là.",
			"Bonne idée",
			"Haha, vendu",
			"Je préviens les autres",
			"Trop hâte"
		];
		// Le faux serveur de la démo. L'app croit parler à la vraie base : on attrape ses demandes ici, et on répond avec le monde de monde.js.
		// Rien ne sort du téléphone, et tout repart à zéro quand on recharge la page.
		// Les amis répondent tout seuls, après quelques secondes : c'est la partie « La vie », en bas.
		const EN = document.documentElement.lang === "en", dire = (t) => EN && typeof t === "string" && Object.hasOwn(ANGLAIS, t) ? ANGLAIS[t] : t, heure = (t) => dire(t);
		const MIN = 6e4, MAINTENANT = Date.now();
		const jour = (n) => {
			const d = new Date();
			d.setDate(d.getDate() + n);
			return [
				d.getFullYear(),
				String(d.getMonth() + 1).padStart(2, "0"),
				String(d.getDate()).padStart(2, "0")
			].join("-");
		};
		// Un texte devient une date, une traduction, ou reste tel quel
		const lu = (v) => /^@-?\d+$/.test(v) ? jour(+v.slice(1)) : dire(v);
		// ---- Les tables
		const idDe = (c) => `00000000-0000-4000-8000-0000000000${c.charCodeAt(0).toString(16)}`;
		let FAMD = "Demo";
		// mon nom de famille
		let VILLE = ["Paris", false];
		// la mienne, et si mes amis la voient
		const P = {};
		// les personnes, par identifiant
		for (const [c, prenom] of Object.entries(GENS)) P[idDe(c)] = {
			id: idDe(c),
			prenom,
			photo: null,
			identifiant: prenom.toLowerCase().normalize("NFD").replace(/[^a-z]/g, "") + ".demo"
		};
		const MOI = idDe("a");
		const E = new Map() // espace → { genre, nom, par, origine, cree, m: Map(personne → { reponse, droit }) }
		, D = new Map() // « espace|clé » → { e, k, d, maj } ; d vaut null quand c'est effacé
		, CONVS = new Map() // conversation → { id, e, cle, messages, dates, lu, maj, salon }
		, AM = {
			amis: new Set([...AMIS].map(idDe)),
			recues: [idDe("n")],
			envoyees: [],
			bloques: []
		};
		let compteur = 1, numero = 1;
		const neuf = () => crypto.randomUUID();
		const espace = (genre, nom, par, membres, plus = {}) => {
			const id = plus.id || neuf();
			E.set(id, {
				id,
				genre,
				nom,
				par,
				cree: MAINTENANT - 9e9 + E.size,
				m: new Map(membres.map((p) => [p, {
					reponse: plus.rep?.[p] ?? null,
					droit: plus.droit?.[p] ?? null
				}])),
				origine: plus.origine
			});
			return id;
		};
		const poser = (e, k, d) => D.set(e + "|" + k, {
			e,
			k,
			d,
			maj: ++compteur
		});
		const ligne = (k) => [...D.values()].find((x) => x.k === k && x.d && E.get(x.e)?.m.has(MOI));
		// ---- Le décor de départ
		const CLE = {};
		// « bande » → son identifiant
		{
			let n = 0;
			for (const [k, x] of Object.entries(ESPACES)) {
				CLE[k] = `10000000-0000-4000-8000-0000000000${(16 + n++).toString(16)}`;
				const par = (o) => o && Object.fromEntries(Object.entries(o).map(([c, v]) => [idDe(c), v]));
				espace(x.genre, dire(x.nom || "Ensemble"), idDe(x.par || "a"), [...x.m].map(idDe), {
					id: CLE[k],
					rep: par(x.rep),
					droit: par(x.droit),
					origine: x.genre === "evenement" && !x.par ? CLE.solo : undefined
				});
			}
		}
		const IMAGES = window.APP.images = {};
		// ph: ['annecy', 12, 4] → douze photos, la quatrième en couverture
		const avecPhotos = (d, qui) => {
			const { ph, jours, ...x } = d;
			if (!ph) return {
				photos: [],
				...x
			};
			const [nom, combien, couv = 0] = ph, photos = [], minis = {}, quand = {};
			for (let i = 0; i < combien; i++) {
				const id = `${qui}/${nom}photo${i}`, u = "https://images.unsplash.com/photo-" + PHOTOS[nom + i] + "?auto=format&q=75&w=";
				IMAGES[id] = u + 1400;
				IMAGES[id + "m"] = u + 560;
				photos.push(id);
				minis[id] = id + "m";
				if (jours) quand[id] = jour(+d.date.slice(1) + Math.floor(i * jours / combien));
			}
			return {
				...x,
				photos,
				minis,
				couv: photos[couv],
				...jours ? { quand } : {}
			};
		};
		const traduire = (d) => Object.fromEntries(Object.entries(d).map(([k, v]) => [k, typeof v === "string" ? lu(v) : v]));
		const MODELES = {
			envies: {
				titre: "",
				detail: "",
				humeur: "sortie",
				lien: ""
			},
			restos: {
				cuisine: "",
				lieu: "",
				infos: "",
				lien: "",
				mot: "",
				date: ""
			},
			voyages: {
				mot: "",
				lieu: "",
				infos: "",
				lien: "",
				depart: "",
				retour: ""
			},
			souvenirs: {
				lieu: "",
				infos: "",
				lien: "",
				mot: "",
				date: ""
			},
			etapes: {
				detail: "",
				ok: false
			},
			depenses: {},
			phrases: {}
		};
		EXEMPLES.forEach(([e, k, d], n) => {
			const c = k.split("/")[0];
			let x = {
				...MODELES[c],
				...c === "souvenirs" ? avecPhotos(d, MOI) : d
			};
			x = {
				...traduire(x),
				cree: MAINTENANT - (n + 1) * 36e5,
				tente: true
			};
			if (c === "depenses") Object.assign(x, {
				par: idDe(d.par),
				pour: [...d.pour].map(idDe)
			});
			if (c === "phrases") x.qui = idDe(d.qui);
			if (e === "solo" && !d.cote && /envies|restos|voyages|souvenirs/.test(c)) x.perso = 1;
			poser(CLE[e], c === "phrases" ? k.replace(/--(.)$/, (_, q) => "--" + idDe(q)) : k, x);
		});
		for (const bout of COEURS.split(",")) {
			const [cible, qui] = bout.split(":"), id = cible.replace(/^idee-/, "").replace(/-retour$/, ""), l = [...D.values()].find((x) => x.k.split("/")[1] === id && !x.k.startsWith("coeurs/"));
			for (const c of qui) poser(l.e, `coeurs/${cible}--${idDe(c)}`, {
				envie: cible,
				qui: idDe(c),
				quand: MAINTENANT - 864e5
			});
		}
		const dater = (il_y_a) => MAINTENANT - il_y_a * MIN;
		const ouvrirConv = (e, cle, plus = {}) => {
			const la = [...CONVS.values()].find((c) => c.e === e && c.cle === cle);
			if (la) return la;
			const c = {
				id: neuf(),
				e,
				cle,
				messages: [],
				dates: [],
				lu: 0,
				maj: 0,
				...plus
			};
			CONVS.set(c.id, c);
			return c;
		};
		const ecrireMsg = (c, a, g, x = null, d = {}, q = Date.now(), r = {}) => {
			const m = {
				i: numero++,
				a,
				g,
				x,
				d,
				q,
				r: new Map(Object.entries(r))
			};
			c.messages.push(m);
			c.maj = Math.max(c.maj, q);
			return m;
		};
		const reactions = (r = {}) => Object.fromEntries(Object.entries(r).map(([c, v]) => [idDe(c), v]));
		for (const [k, x] of Object.entries(DISCUSSIONS)) {
			const c = ouvrirConv(ligne(k).e, k);
			for (const [a, t, il, r] of x.m) ecrireMsg(c, idDe(a), "texte", dire(t), {}, dater(il), reactions(r));
			if (x.dates) {
				ecrireMsg(c, idDe(x.dates[0].par), "dates", null, {}, dater(290));
				c.dates = x.dates.map((d) => ({
					id: neuf(),
					jour: lu(d.jour),
					fin: null,
					heure: d.heure,
					par: idDe(d.par),
					v: new Set([...d.v].map(idDe))
				}));
			}
			c.lu = c.messages.at(-1).i - x.neufs;
		}
		{
			const e = espace("salon", dire(SALON.titre), idDe(SALON.de), [...SALON.m].map(idDe)), c = ouvrirConv(e, "", { salon: {
				titre: dire(SALON.titre),
				genre: "sortie",
				tour: 1,
				premier: dater(120),
				cree: dater(140),
				invites: [],
				lieux: []
			} });
			const [un, deux] = SALON.textes;
			ecrireMsg(c, idDe(un[0]), "texte", dire(un[1]), {}, dater(un[2]));
			SALON.lieux.forEach((l, n) => {
				const id = neuf();
				c.salon.lieux.push({
					id,
					nom: dire(l.nom),
					par: idDe(l.par),
					infos: {
						ou: l.ou,
						adresse: "",
						sorte: l.sorte,
						cuisine: dire(l.cuisine),
						lien: "",
						mot: "",
						d: l.d || ""
					},
					final: true,
					v: new Set([...l.v].map(idDe))
				});
				ecrireMsg(c, idDe(l.par), "lieu", null, { l: id }, dater(120 - n * 20));
				if (n === 1) ecrireMsg(c, idDe(deux[0]), "texte", dire(deux[1]), {}, dater(deux[2]), reactions(deux[3]));
			});
			c.lu = c.messages.at(-1).i - 1;
		}
		let recu = {
			id: neuf(),
			k: "souvenirs/bretagne",
			e: null
		};
		{
			const qui = idDe(RECU.de);
			recu.e = espace("evenement", "Ensemble", qui, [qui], { rep: { [qui]: "oui" } });
			poser(recu.e, recu.k, {
				...MODELES.souvenirs,
				...traduire(avecPhotos(RECU.contenu, qui)),
				adr: RECU.adresses.map((a) => ({
					lien: "",
					...traduire(a)
				})),
				cree: MAINTENANT - 6e8
			});
		}
		// ---- Lire
		const membresDe = (e) => [...e.m].map(([id, m]) => ({
			id,
			prenom: P[id].prenom,
			photo: P[id].photo,
			...e.genre === "evenement" ? {
				reponse: m.reponse,
				...m.droit ? { droit: m.droit } : {}
			} : {}
		}));
		const hote = (e) => e.genre !== "evenement" || e.par === MOI || !!E.get(e.origine)?.m.has(MOI);
		const etat = () => {
			const miens = [...E.values()].filter((e) => e.m.has(MOI));
			return {
				t: compteur,
				moi: {
					id: MOI,
					prenom: P[MOI].prenom,
					photo: P[MOI].photo,
					secours: true,
					mail: "leo@exemple.fr",
					comptes: "essai",
					oblige: false,
					ville: VILLE[0],
					ville_vue: VILLE[1]
				},
				espaces: miens.filter((e) => e.genre !== "salon").sort((a, b) => a.genre < b.genre ? -1 : a.genre > b.genre ? 1 : a.cree - b.cree).map((e) => ({
					id: e.id,
					genre: e.genre,
					nom: e.nom,
					mien: e.par === MOI,
					cree: e.cree,
					membres: membresDe(e),
					...e.genre === "evenement" ? {
						par: e.par,
						origine: E.get(e.origine)?.m.has(MOI) ? e.origine : null,
						hote: hote(e)
					} : {}
				}))
			};
		};
		const visibles = (f) => [...D.values()].filter((x) => E.get(x.e)?.m.has(MOI) && f(x)).map((x) => [
			x.e,
			x.k,
			x.d
		]);
		const nomDoc = (d) => d ? d.nom || d.court || d.titre || "" : "";
		const neufsDe = (c) => c.messages.filter((m) => m.i > c.lu && m.a !== MOI).length;
		const finSalon = (s) => s.tour === 2 ? s.second + 12 * 60 * MIN : s.premier ? s.premier + 24 * 60 * MIN : null;
		const lots = () => {
			const x = D.get(recu.e + "|" + recu.k);
			return [{
				c: "souvenirs",
				id: recu.k.split("/")[1],
				titre: x.d.titre,
				date: x.d.date,
				fin: x.d.fin || "",
				lieu: x.d.lieu || "",
				e: recu.e,
				n: x.d.photos.length,
				couv: x.d.minis[x.d.couv]
			}];
		};
		const voir = (c) => {
			const e = E.get(c.e), s = c.salon;
			return {
				id: c.id,
				espace: c.e,
				cle: c.cle,
				salon_de: c.salon_de || null,
				titre: s ? s.titre : nomDoc(D.get(c.e + "|" + c.cle)?.d),
				hote: hote(e),
				t: Date.now(),
				gens: [...e.m].map(([id, m]) => ({
					id,
					prenom: P[id].prenom,
					photo: P[id].photo,
					reponse: m.reponse
				})),
				autres: [],
				messages: c.messages.map((m) => ({
					...m,
					d: { ...m.d },
					r: m.r.size ? [...m.r] : null
				})),
				dates: c.dates.map((d) => ({
					...d,
					v: [...d.v]
				})).sort((a, b) => a.jour + a.heure < b.jour + b.heure ? -1 : 1),
				salon: s && {
					genre: s.genre,
					tour: s.tour,
					mien: e.par === MOI,
					chance: null,
					fin: finSalon(s),
					efface: s.cree + 7 * 864e5,
					invites: s.invites.map((p) => P[p].prenom),
					lieux: s.lieux.map((l) => ({
						...l.infos,
						id: l.id,
						nom: l.nom,
						par: l.par,
						essai: false,
						final: l.final,
						v: [...l.v]
					}))
				}
			};
		};
		const discussions = () => {
			const C = [...CONVS.values()].filter((c) => E.get(c.e)?.m.has(MOI) && !c.parti);
			const sorties = [...D.values()].filter((x) => {
				const e = E.get(x.e), d = x.d;
				return d && e?.m.has(MOI) && e.m.size > 1 && /^(envies|voyages)\//.test(x.k) && !d.faite && !d.fini && !d.cote && (x.k.startsWith("voyages/") || d.date || d.choisi) && (d.retour || d.date || d.depart || "9") >= jour(-1);
			});
			return {
				demandes: AM.recues.length,
				salons: C.filter((c) => c.salon).sort((a, b) => b.maj - a.maj).map((c) => ({
					conv: c.id,
					titre: c.salon.titre,
					genre: c.salon.genre,
					tour: c.salon.tour,
					fin: finSalon(c.salon),
					chance: null,
					gens: E.get(c.e).m.size,
					votes: c.salon.lieux.reduce((n, l) => n + l.v.size, 0),
					mien: c.salon.lieux.some((l) => l.v.has(MOI)),
					lieux: c.salon.lieux.filter((l) => l.final).map((l) => ({
						nom: l.nom,
						sorte: l.infos.sorte,
						cuisine: l.infos.cuisine,
						d: l.infos.d,
						v: l.v.size
					})).sort((a, b) => b.v - a.v),
					de: null,
					neuf: neufsDe(c)
				})),
				sorties: sorties.map((x) => {
					const c = C.find((q) => q.e === x.e && q.cle === x.k), m = c?.messages.at(-1);
					return {
						o: c?.maj || x.d.cree || 0,
						conv: c?.id || null,
						e: x.e,
						k: x.k,
						q: c?.maj || null,
						neuf: c ? neufsDe(c) : 0,
						dates: c?.dates.length || 0,
						d: m ? {
							a: P[m.a]?.prenom || null,
							mien: m.a === MOI,
							g: m.g,
							x: m.x?.slice(0, 120) ?? null,
							d: m.d
						} : null
					};
				}).sort((a, b) => b.o - a.o),
				avis: [],
				partages: recu && !E.get(recu.e).m.has(MOI) ? [{
					id: recu.id,
					de: P[idDe(RECU.de)].prenom,
					droit: "photos",
					lots: lots()
				}] : []
			};
		};
		const carte = (p) => ({
			id: p,
			prenom: P[p].prenom,
			photo: P[p].photo,
			identifiant: P[p].identifiant
		});
		// ---- Écrire
		const conv = (id) => {
			const c = CONVS.get(id);
			if (!c || !E.get(c.e)?.m.has(MOI)) throw "conv_fermee";
			return c;
		};
		// Tout le monde a voté : le lieu gagnant devient une sortie, et la discussion y passe
		const trancher = (c) => {
			const s = c.salon, e = E.get(c.e);
			if (!s || e.m.size < 2) return;
			const L = s.lieux.filter((l) => l.final), voix = L.reduce((n, l) => n + l.v.size, 0);
			if (!L.length || voix < e.m.size) return;
			const haut = Math.max(...L.map((l) => l.v.size)), ex = L.filter((l) => l.v.size === haut);
			if (ex.length > 1 && s.tour === 1) {
				for (const l of s.lieux) l.final = ex.includes(l), l.v.clear();
				Object.assign(s, {
					tour: 2,
					second: Date.now()
				});
				ecrireMsg(c, null, "auto", null, {
					q: "tour2",
					n: ex.length
				});
				for (const p of e.m.keys()) if (p !== MOI) plusTard(3500, () => voter(c, p, ex[0].id));
				return;
			}
			const hasard = ex.length > 1, g = ex[hasard ? Math.floor(Math.random() * ex.length) : 0], k = (s.genre === "voyage" ? "voyages/" : "envies/") + neuf().slice(0, 14).replace(/-/g, ""), n = espace("evenement", "Ensemble", e.par, [...e.m.keys()]);
			poser(n, k, {
				...s.genre === "voyage" ? {
					...MODELES.voyages,
					nom: g.nom,
					lieu: g.infos.ou
				} : {
					...MODELES.envies,
					court: g.nom,
					detail: g.infos.adresse || g.infos.ou,
					sorte: g.infos.sorte,
					cuisine: g.infos.cuisine,
					d: g.infos.d,
					date: "",
					heure: "",
					reserve: ""
				},
				choisi: 1,
				cree: Date.now()
			});
			for (const m of c.messages) {
				const l = m.g === "lieu" && s.lieux.find((x) => x.id === m.d.l);
				if (l) m.d = {
					...l.infos,
					l: l.id,
					nom: l.nom,
					par: l.par,
					v: l.v.size,
					gagne: l === g
				};
			}
			ecrireMsg(c, null, "auto", null, {
				q: "gagne",
				nom: g.nom,
				...g.infos,
				voix: haut,
				sur: e.m.size,
				hasard,
				ex: hasard ? ex.map((l) => ({
					nom: l.nom,
					...l.infos,
					g: l === g
				})) : []
			});
			E.delete(c.e);
			Object.assign(c, {
				e: n,
				cle: k,
				salon: null,
				salon_de: c.id
			});
		};
		const voter = (c, p, lieu) => {
			if (!c.salon) throw "salon_fini";
			for (const l of c.salon.lieux) l.v.delete(p);
			if (lieu) c.salon.lieux.find((l) => l.id === lieu)?.v.add(p);
			trancher(c);
		};
		const proposer = (c, p, nom, infos) => {
			if (!c.salon) throw "salon_fini";
			if (c.salon.lieux.filter((l) => l.par === p).length >= 2) throw "deux_lieux";
			const id = neuf();
			c.salon.lieux.push({
				id,
				nom,
				par: p,
				infos: {
					ou: "",
					adresse: "",
					sorte: "autre",
					cuisine: "",
					lien: "",
					mot: "",
					d: "",
					...infos
				},
				final: true,
				v: new Set()
			});
			c.salon.premier ??= Date.now();
			ecrireMsg(c, p, "lieu", null, { l: id });
			return id;
		};
		// Une chose rangée dans un espace devient un moment à part, où l'on peut inviter quelqu'un d'autre
		const ouvrirMoment = (k) => {
			const x = ligne(k);
			if (!x) throw "introuvable";
			const e = E.get(x.e);
			if (e.genre === "evenement") return x.e;
			const rep = Object.fromEntries([...e.m.keys()].map((p) => [p, p === MOI || e.genre !== "groupe" || k.startsWith("souvenirs/") ? "oui" : null])), n = espace("evenement", "Ensemble", MOI, [...e.m.keys()], {
				origine: x.e,
				rep
			}), id = k.split("/")[1];
			for (const y of [...D.values()]) if (y.e === x.e && y.d && (y.k === k || y.k.startsWith("coeurs/") && y.d.envie === id || y.k.startsWith("depenses/") && y.d.sur === id)) {
				poser(n, y.k, y.d);
				poser(x.e, y.k, null);
			}
			for (const c of CONVS.values()) if (c.e === x.e && c.cle === k) c.e = n;
			return n;
		};
		const ajouter = (e, p, droit = null) => E.get(e).m.set(p, {
			reponse: droit ? "oui" : null,
			droit
		});
		const changerDoc = (k, f) => {
			const x = ligne(k);
			if (x) poser(x.e, k, f({ ...x.d }));
		};
		// ---- Les demandes de l'app, une par une. Le nom est celui de la vraie base.
		const REPONDRE = {
			ouvrir: () => ({
				...etat(),
				docs: visibles((x) => x.d)
			}),
			depuis: ({ t }) => ({
				...etat(),
				docs: visibles((x) => x.maj > t)
			}),
			changer: ({ liste }) => liste.forEach(({ e, c, d }) => poser(e, c, d)),
			discussions,
			conv_voir: ({ c }) => voir(conv(c)),
			conv_lire: ({ c, m }) => void (conv(c).lu = Math.max(conv(c).lu, m)),
			conv_ouvrir: ({ k }) => {
				const c = ouvrirConv(ligne(k).e, k);
				c.parti = false;
				return c.id;
			},
			conv_ecrire: ({ c, texte, photo, mini }) => {
				const v = conv(c), m = ecrireMsg(v, MOI, photo ? "photo" : "texte", texte || null, photo ? {
					p: photo,
					m: mini
				} : {});
				v.lu = m.i;
				repondreAuMessage(v, m);
				return m.i;
			},
			conv_quitter: ({ c }) => void (conv(c).salon ? E.get(conv(c).e).m.delete(MOI) : conv(c).parti = true),
			conv_supprimer: ({ c }) => void (conv(c).salon ? E.delete(conv(c).e) : CONVS.delete(c)),
			conv_album: ({ k }) => [...CONVS.values()].filter((c) => c.cle === k).flatMap((c) => c.messages.filter((m) => m.g === "photo" && m.d.album).map((m) => [m.d.p, m.d.m])),
			message_effacer: ({ m }) => CONVS.forEach((c) => c.messages = c.messages.filter((x) => x.i !== m)),
			message_reagir: ({ m, r }) => CONVS.forEach((c) => {
				const x = c.messages.find((y) => y.i === m);
				if (x) r ? x.r.set(MOI, r) : x.r.delete(MOI);
			}),
			message_signaler: () => null,
			message_album: ({ m, oui }) => CONVS.forEach((c) => c.messages.forEach((x) => x.i === m && (oui ? x.d.album = 1 : delete x.d.album))),
			salon_ouvrir: ({ titre, genre, gens }) => {
				const e = espace("salon", titre, MOI, [MOI]), c = ouvrirConv(e, "", { salon: {
					titre,
					genre,
					tour: 1,
					cree: Date.now(),
					invites: [...gens],
					lieux: []
				} });
				c.maj = Date.now();
				animerSalon(c, gens);
				return c.id;
			},
			salon_inviter: ({ c, gens }) => {
				conv(c).salon.invites.push(...gens);
				animerSalon(conv(c), gens);
			},
			salon_repondre: () => null,
			salon_finir: ({ c }) => trancher(conv(c)),
			lieu_proposer: ({ c, nom, infos }) => {
				const v = conv(c), id = proposer(v, MOI, nom, infos);
				voterApresMoi(v, id);
				return id;
			},
			lieu_retirer: ({ c, lieu }) => {
				const v = conv(c);
				v.salon.lieux = v.salon.lieux.filter((l) => l.id !== lieu);
				v.messages = v.messages.filter((m) => m.d.l !== lieu);
			},
			voter: ({ c, lieu }) => {
				const v = conv(c);
				voter(v, MOI, lieu);
				if (lieu && v.salon) voterApresMoi(v, lieu);
			},
			dates_proposer: ({ c, liste }) => {
				const v = conv(c);
				if (!v.dates.length) ecrireMsg(v, MOI, "dates");
				for (const d of liste) if (!v.dates.some((x) => x.jour === d.jour && x.heure === (d.heure || ""))) v.dates.push({
					id: neuf(),
					jour: d.jour,
					fin: d.fin || null,
					heure: d.heure || "",
					par: MOI,
					v: new Set([MOI])
				});
				// chacun coche une date sur deux, sauf la première, qui va à tout le monde
				let t = 2500;
				for (const p of E.get(v.e).m.keys()) if (p !== MOI) plusTard(t += 1400, () => v.dates.forEach((d, n) => (n === 0 || Math.random() > .5) && d.v.add(p)));
			},
			date_voter: ({ c, d, oui }) => {
				const x = conv(c).dates.find((y) => y.id === d);
				if (x) oui ? x.v.add(MOI) : x.v.delete(MOI);
			},
			date_fixer: ({ c, d }) => {
				const v = conv(c), x = v.dates.find((y) => y.id === d);
				changerDoc(v.cle, (o) => ({
					...o,
					...v.cle.startsWith("voyages/") ? {
						depart: x.jour,
						retour: x.fin || x.jour
					} : {
						date: x.jour,
						heure: x.heure,
						reserve: "1"
					}
				}));
				v.messages = v.messages.filter((m) => m.g !== "dates");
				ecrireMsg(v, MOI, "auto", null, {
					q: "date",
					jour: x.jour,
					fin: x.fin,
					heure: x.heure
				});
				v.dates = [];
			},
			ouvrir_evenement: ({ k }) => ouvrirMoment(k),
			ajouter_gens: ({ e, gens }) => gens.forEach((p, n) => (ajouter(e, p), plusTard(4e3 + n * 1800, () => (E.get(e)?.m.get(p) || {}).reponse === null && (E.get(e).m.get(p).reponse = "oui")))),
			retirer_gens: ({ e, qui }) => void E.get(e).m.delete(qui),
			repondre: ({ e, r }) => {
				if (r === "non") return void E.get(e).m.delete(MOI);
				E.get(e).m.get(MOI).reponse = r;
			},
			partager: ({ cles, gens, droit }) => {
				const L = cles.map(ouvrirMoment);
				gens.forEach((p, n) => plusTard(4e3 + n * 1500, () => L.forEach((e) => E.get(e).m.has(p) || ajouter(e, p, droit))));
				return gens.length;
			},
			partage_lien: ({ cles }) => (cles.map(ouvrirMoment), "demo" + neuf().slice(0, 8)),
			partage_voir: () => null,
			partage_repondre: ({ choix }) => {
				if (!recu) throw "invitation_perimee";
				if (choix?.length) E.get(recu.e).m.set(MOI, {
					reponse: "oui",
					droit: "photos"
				});
				if (choix?.length) {
					for (const x of D.values()) if (x.e === recu.e) x.maj = ++compteur;
				}
				if (!choix?.length) recu = null;
				return choix?.length || 0;
			},
			droit_changer: ({ e, qui, d }) => void (E.get(e).m.get(qui).droit = d),
			photo_oter: ({ k, photo }) => changerDoc(k, (d) => ({
				...d,
				photos: d.photos.filter((p) => p !== photo)
			})),
			poser_photos: ({ k, ajout, m }) => changerDoc(k, (d) => ({
				...d,
				photos: [...d.photos || [], ...ajout],
				minis: {
					...d.minis,
					...m
				}
			})),
			creer_groupe_app: ({ titre }) => espace("groupe", titre, MOI, [MOI]),
			groupe_avec: ({ titre, gens }) => espace("groupe", titre, MOI, [MOI, ...gens]),
			renommer_groupe: ({ e, titre }) => void (E.get(e).nom = titre),
			quitter: ({ e }) => void E.get(e).m.delete(MOI),
			profil: ({ nom, portrait }) => void Object.assign(P[MOI], {
				prenom: nom || P[MOI].prenom,
				photo: portrait
			}),
			inscriptions: () => true,
			ville_dire: ({ v, vue }) => void (VILLE = [v || null, !!(v && vue)]),
			villes_voir: () => [],
			commencer: ({ nom, famille }) => void (P[MOI].prenom = nom, FAMD = famille || FAMD),
			nom_dire: ({ famille }) => void (FAMD = famille),
			inviter: () => "demo" + neuf().slice(0, 8),
			amis_voir: () => ({
				moi: {
					identifiant: P[MOI].identifiant,
					nom: FAMD,
					lien: "demodemodemo"
				},
				amis: [...AM.amis].map((p) => ({
					...carte(p),
					n: 1
				})),
				recues: AM.recues.map(carte),
				envoyees: AM.envoyees,
				bloques: AM.bloques.map((p) => ({
					id: p,
					prenom: P[p].prenom
				}))
			}),
			ami_demander: ({ t, lien, qui }) => {
				const p = qui || Object.keys(P).find((q) => P[q].identifiant === String(lien || t).replace(/^@/, "").toLowerCase());
				if (!p) return { etat: "inconnue" };
				if (p === MOI) throw "cest_toi";
				if (AM.amis.has(p)) return {
					...carte(p),
					etat: "ami"
				};
				AM.envoyees.push(p);
				plusTard(4e3, () => (AM.amis.add(p), AM.envoyees = AM.envoyees.filter((q) => q !== p)), "amis");
				return {
					...carte(p),
					etat: "demande"
				};
			},
			ami_repondre: ({ qui, oui }) => {
				AM.recues = AM.recues.filter((p) => p !== qui);
				if (oui) AM.amis.add(qui);
			},
			ami_retirer: ({ qui }) => void AM.amis.delete(qui),
			bloquer: ({ qui, oui }) => void (oui ? (AM.bloques.push(qui), AM.amis.delete(qui)) : AM.bloques = AM.bloques.filter((p) => p !== qui)),
			ami_lien: () => "demodemodemo",
			identifiant_changer: ({ t }) => P[MOI].identifiant = String(t).replace(/^@/, "").toLowerCase(),
			ami_voir: ({ lien }) => {
				const p = Object.keys(P).find((q) => "@" + P[q].identifiant === String(lien).toLowerCase());
				return p ? {
					prenom: dire(P[p].prenom),
					identifiant: P[p].identifiant,
					moi: p === MOI,
					ami: AM.amis.has(p)
				} : null;
			},
			cartes_voir: () => ({
				miennes: MIENNES,
				amis: CARTES.map((c, n) => ({
					id: "carte" + n,
					de: carte(idDe(c.de)),
					ville: dire(c.ville),
					an: new Date().getFullYear(),
					lieux: c.lieux.map((l) => ({
						lien: "",
						fav: false,
						...traduire(l)
					}))
				}))
			}),
			carte_poser: ({ k, ville, an, lieux, sauf }) => {
				REPONDRE.carte_retirer({ k });
				MIENNES.push({
					k,
					ville,
					an,
					lieux,
					sauf
				});
			},
			carte_retirer: ({ k }) => void MIENNES.splice(0, MIENNES.length, ...MIENNES.filter((c) => c.k !== k)),
			adresses_ouvertes: () => [],
			carnet_chercher: () => [],
			notifs_etat: () => ({
				pub: null,
				muets: MUETS
			}),
			sourdine: ({ e, oui }) => void (oui ? MUETS.push(e) : MUETS.splice(MUETS.indexOf(e), 1)),
			est_proprio: () => false,
			passage: () => "démo-1234",
			cle_secours: () => "demo-demo-demo-demo",
			entree: () => "essai"
		};
		const MIENNES = [], MUETS = [];
		// ---- La vie : ce que font les amis, quelques secondes plus tard
		const signaler = (quoi) => {
			window.APP.actualiser?.();
			window.APP.signal?.(quoi);
		};
		function plusTard(ms, f, quoi = "conv") {
			setTimeout(() => {
				try {
					f();
				} catch {}
				compteur++;
				signaler(quoi);
			}, ms);
		}
		let tour = 0;
		// Un ami réagit, un autre répond
		function repondreAuMessage(c, m) {
			const gens = [...E.get(c.e).m.keys()].filter((p) => p !== MOI);
			if (!gens.length) return;
			const un = gens[tour % gens.length], autre = gens[(tour + 1) % gens.length], texte = REPONSES[tour++ % REPONSES.length];
			plusTard(1800, () => m.r.set(un, m.g === "photo" ? "coeur" : "bravo"));
			plusTard(3800, () => ecrireMsg(c, autre, "texte", dire(texte)));
		}
		// Les invités arrivent, puis l'un d'eux propose un lieu
		function animerSalon(c, gens) {
			gens.forEach((p, n) => plusTard(2500 + n * 1500, () => {
				if (!c.salon) return;
				c.salon.invites = c.salon.invites.filter((q) => q !== p);
				ajouter(c.e, p);
				ecrireMsg(c, p, "auto", null, { q: "arrive" });
			}));
			if (!gens.length) return;
			const voyage = c.salon.genre === "voyage";
			plusTard(4200 + gens.length * 1500, () => {
				if (!c.salon || c.salon.lieux.some((l) => l.par === gens[0])) return;
				const id = voyage ? proposer(c, gens[0], dire("Copenhague"), {
					ou: dire("Danemark"),
					sorte: "voyage"
				}) : proposer(c, gens[0], "Le Flipper", {
					ou: "Paris 10e",
					sorte: "bar",
					cuisine: dire("Bar et jeux d'arcade")
				});
				voter(c, gens[0], id);
			});
		}
		// Une fois que j'ai voté, ceux qui n'ont rien dit votent à leur tour, plutôt comme moi
		function voterApresMoi(c, lieu) {
			const reste = [...E.get(c.e).m.keys()].filter((p) => p !== MOI && !c.salon.lieux.some((l) => l.v.has(p)));
			reste.forEach((p, n) => plusTard(3e3 + n * 1700, () => c.salon && !c.salon.lieux.some((l) => l.v.has(p)) && voter(c, p, lieu)));
		}
		// ---- Attraper les demandes de l'app
		const vraiFetch = window.fetch.bind(window);
		const reponse = (d, code = 200) => new Response(d === undefined || d === null ? "null" : JSON.stringify(d), {
			status: code,
			headers: { "Content-Type": "application/json" }
		});
		window.fetch = async (u, o = {}) => {
			const chemin = String(u?.url || u);
			if (!chemin.startsWith("demo:")) return vraiFetch(u, o);
			await new Promise((r) => setTimeout(r, 60));
			const rpc = /\/rpc\/(\w+)/.exec(chemin)?.[1];
			if (rpc) {
				if (rpc === "ouvrir" && !session()) return reponse(null);
				try {
					// une copie : l'app ne touche jamais aux tables
					const r = REPONDRE[rpc]?.(JSON.parse(o.body || "{}"));
					return reponse(r === undefined ? null : r);
				} catch (e) {
					if (typeof e !== "string") console.error(rpc, e);
					return reponse({ message: typeof e === "string" ? e : "introuvable" }, 400);
				}
			}
			if (chemin.includes("/auth/v1/")) return reponse({
				access_token: "demo",
				refresh_token: "demo",
				expires_in: 1e8,
				user: {
					id: MOI,
					email: "leo@exemple.fr"
				}
			});
			if (chemin.includes("/functions/")) return reponse({ actif: false });
			return reponse([]);
		};
		// ---- La mémoire du téléphone : elle repart à zéro à chaque ouverture, sauf la langue. « ?accueil » montre l'arrivée d'une nouvelle personne.
		const NOM = window.APP.nom, session = () => localStorage.getItem(NOM + "-session");
		try {
			for (const k of Object.keys(localStorage)) if (k.startsWith(NOM) && k !== NOM + "-langue") localStorage.removeItem(k);
			sessionStorage.removeItem("vue");
			sessionStorage.removeItem("recu");
			if (!/[?&]accueil/.test(location.search)) {
				// ce que le téléphone avait la dernière fois : l'app s'ouvre d'un coup, sans page vide
				const { moi, espaces } = etat();
				localStorage.setItem(NOM + "-copie", JSON.stringify({
					moi,
					espaces,
					docs: visibles((x) => x.d).map(([e, k, d]) => [k, {
						e,
						d
					}])
				}));
				localStorage.setItem(NOM + "-disc", JSON.stringify(discussions()));
				localStorage.setItem(NOM + "-session", JSON.stringify({
					j: "demo",
					r: "demo",
					fin: MAINTENANT + 1e12,
					m: "leo@exemple.fr"
				}));
				localStorage.setItem(NOM + "-compte", JSON.stringify({
					la: true,
					notifV: 9,
					mesV: 1,
					prop: false,
					rappel: MAINTENANT + 1e12,
					anniv: "1995-06-12",
					gouts: {
						oui: MAINTENANT,
						corr: {
							"categorie:resto": 1,
							"cuisine:japonais": 1,
							"categorie:club": 1,
							"ambiance:festif": 1,
							"ambiance:techno": 1,
							"categorie:scene": 1,
							"ambiance:jazz": 1
						},
						non: [],
						reg: []
					}
				}));
			}
		} catch {}
	})();
	const adresses = Object.entries(window.APP.images).map(([id, u]) => [id, [u, Date.now() + 1e12]]);
	localStorage.setItem(NOM + "-photos", JSON.stringify(Object.fromEntries(adresses)));
})();
