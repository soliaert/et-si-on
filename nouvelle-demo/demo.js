(() => {
	const NOM = "et-si-on-demo-app";
	window.APP = {
		url: "demo:",
		nom: NOM,
		signe: true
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
		"Japon": "Japan",
		"Bistrot": "Bistro",
		"Dix tables, pas de musique, et un gâteau si on prévient la veille.": "Ten tables, no music, and a cake if you warn them the day before.",
		"Cuisine orientale": "Middle Eastern food",
		"De grands plats au milieu de la table. Facile à six.": "Big dishes in the middle of the table. Easy for six.",
		"Un bol qui réchauffe, servi jusqu'à minuit.": "A warming bowl, served until midnight.",
		"Soupes et tartines": "Soups and open sandwiches",
		"Une petite salle, des bougies, et une soupe qui change chaque jour.": "A small room, candles, and a soup that changes every day.",
		"Des box en bois où l'on s'entend parler, même le samedi.": "Wooden booths where you can hear each other, even on Saturdays.",
		"Huit places au comptoir, face au chef.": "Eight seats at the counter, facing the chef.",
		"Grandes tables, pizzas à partager, addition légère.": "Big tables, pizzas to share, a light bill.",
		"Italien": "Italian",
		"Des pâtes faites le matin même, dans une salle en briques.": "Pasta made that very morning, in a brick-walled room.",
		"Végétarien": "Vegetarian",
		"Tout vient du jardin sur le toit. La carte change chaque semaine.": "Everything comes from the rooftop garden. New menu every week.",
		"Gastronomique": "Fine dining",
		"Pour une vraie fête : un menu surprise et une vue sur les toits.": "For a real celebration: a surprise menu and a view over the rooftops.",
		"Brunch jusqu'à 16 h, sans réserver.": "Brunch until 4 pm, no booking needed.",
		"Thé et gâteaux": "Tea and cakes",
		"Des fauteuils profonds et personne ne presse personne.": "Deep armchairs, and nobody rushes anybody.",
		"On entre par la bibliothèque. Lumière basse, on s'entend parler.": "You enter through the bookcase. Low light, and you can hear each other.",
		"Bar à vin": "Wine bar",
		"Verres à partir de 5 € et planches à partager dans une cour.": "Glasses from €5 and boards to share in a courtyard.",
		"Bar dansant": "Dance bar",
		"On commence assis, on finit debout. Entrée libre.": "You start sitting down and end up dancing. Free entry.",
		"House et disco": "House and disco",
		"Un vieux bateau, deux pistes, ouvert jusqu'à 6 h.": "An old boat, two dance floors, open until 6 am.",
		"Un bon son, peu de lumière, et pas de téléphone sur la piste.": "Good sound, little light, and no phones on the dance floor.",
		"Concert de jazz": "Jazz concert",
		"Un trio chaque soir à 21 h, à deux mètres de ta table.": "A trio every night at 9 pm, two metres from your table.",
		"De nouveaux groupes chaque jeudi, dans une salle de 150 places.": "New bands every Thursday, in a 150-seat venue.",
		"Exposition": "Exhibition",
		"Gratuit, au chaud, et on fait le tour en une heure.": "Free, warm, and you can see it all in an hour.",
		"Musée": "Museum",
		"Des objets impossibles et une salle qu'on visite dans le noir.": "Impossible objects, and one room you visit in the dark.",
		"Théâtre": "Theatre",
		"Une comédie d'une heure et quart. On sort avant 21 h pour dîner.": "A 75-minute comedy. Out before 9 pm, in time for dinner.",
		"Six humoristes, dix minutes chacun. Aucun temps mort.": "Six comedians, ten minutes each. Never a dull moment.",
		"Céramique": "Pottery",
		"Deux heures pour faire un bol. On le récupère cuit après.": "Two hours to make a bowl. Pick it up fired later.",
		"Cours de cuisine": "Cooking class",
		"On apprend les gyozas, puis on mange tout.": "You learn to make gyoza, then eat them all.",
		"Jeux de société": "Board games",
		"400 jeux, et quelqu'un pour expliquer les règles.": "400 games, and someone to explain the rules.",
		"Jeux d'arcade": "Arcade games",
		"Bornes à volonté après 18 h. Les perdants paient le verre.": "Unlimited play after 6 pm. Losers buy the drinks.",
		"Escape game": "Escape room",
		"Une heure pour sortir, de trois à six joueurs.": "One hour to get out, three to six players.",
		"Un salon privé : seuls les amis entendent.": "A private room: only your friends will hear.",
		"Halle à manger": "Food hall",
		"Six cuisines, de grandes tables, des baby-foots, et un DJ à partir de 22 h.": "Six kitchens, big tables, table football, and a DJ from 10 pm.",
		"Bar dans une école": "Bar in an old school",
		"Planches à partager, jeux dans les classes, et on danse dans le gymnase.": "Sharing boards, games in the classrooms, and dancing in the gym.",
		"Dîner et jeux": "Dinner and games",
		"On dîne, puis la table se transforme en plateau de jeu. On s'entend parler.": "You have dinner, then the table turns into a board game. You can hear each other.",
		"Deux parties et des frites. Les scores restent affichés.": "Two games and chips. Scores stay on display.",
		"Une heure de marche, un étang, et un kiosque à crêpes au bout.": "An hour's walk, a pond, and a crêpe stand at the end.",
		"Barque": "Rowing boats",
		"On rame à deux, une île à faire tranquillement le tour.": "Row for two, with an island to circle at your own pace.",
		"Pique-nique": "Picnic",
		"La plus belle vue pour le prix d'une baguette.": "The best view, for the price of a baguette.",
		"Deux heures au chaud, thé à la menthe compris.": "Two hours in the warmth, mint tea included.",
		"Un bassin rien que pour vous, réservé à l'heure.": "A pool all to yourselves, booked by the hour.",
		"Du soleil, la mer à trente minutes en train, et on mange bien pour pas cher.": "Sun, the sea thirty minutes away by train, and good cheap food.",
		"Les meilleures pizzas, Pompéi, et des îles à une heure de bateau.": "The best pizza, Pompeii, and islands an hour away by boat.",
		"Séville": "Seville",
		"Espagne": "Spain",
		"Des tapas, des orangers, et des soirées qui commencent tard.": "Tapas, orange trees, and evenings that start late.",
		"Athènes": "Athens",
		"Grèce": "Greece",
		"L'Acropole le matin, la plage en tram l'après-midi.": "The Acropolis in the morning, the beach by tram in the afternoon.",
		"Les calanques à pied, un bain, et trois heures de train depuis Paris.": "Hiking the Calanques, a swim, and three hours by train from Paris.",
		"Un lac où l'on nage, des montagnes autour, et tout se fait à vélo.": "A lake to swim in, mountains all around, and everything by bike.",
		"Un sentier fait tout le tour de l'île. Très peu de voitures.": "A path runs all the way round the island. Very few cars.",
		"Allemagne": "Germany",
		"On danse tard, on brunche tard, et les musées sont immenses.": "Late nights, late brunches, and huge museums.",
		"Hongrie": "Hungary",
		"Des bains chauds le jour, des bars en ruine le soir.": "Hot baths by day, ruin bars by night.",
		"Crète": "Crete",
		"Des plages, des gorges à descendre à pied, et des tavernes sur l'eau.": "Beaches, gorges to hike down, and tavernas by the water.",
		"Le Colisée et le Forum": "The Colosseum and the Forum",
		"Arriver à l'ouverture, il fait plus frais.": "Get there at opening time, it's cooler.",
		"Le Trastevere au coucher du soleil": "Trastevere at sunset",
		"Ruelles, places, et un verre dehors.": "Lanes, squares, and a drink outside.",
		"La chapelle Sixtine": "The Sistine Chapel",
		"Dans les musées du Vatican.": "In the Vatican Museums.",
		"La villa Borghèse à vélo": "Villa Borghese by bike",
		"Un grand parc, et la vue depuis le Pincio.": "A big park, and the view from the Pincio.",
		"Le Panthéon, puis la fontaine de Trevi": "The Pantheon, then the Trevi Fountain",
		"Tout se fait à pied.": "All within walking distance.",
		"Un café debout, piazza Farnese": "A standing coffee, Piazza Farnese",
		"Au comptoir, comme les Romains.": "At the counter, like the Romans.",
		"Les thermes de Caracalla": "The Baths of Caracalla",
		"Immenses, et bien plus calmes que le Forum.": "Huge, and far quieter than the Forum.",
		"Dîner dans le Ghetto": "Dinner in the Ghetto",
		"Pour les artichauts à la juive.": "For the Jewish-style artichokes.",
		"Un marché du matin à Testaccio": "A morning market in Testaccio",
		"Pour goûter de tout, debout.": "To taste a bit of everything, standing up.",
		"Monter au Janicule": "Climb the Janiculum",
		"Toute la ville d'un coup.": "The whole city at a glance.",
		"La voie Appienne": "The Appian Way",
		"Des pavés de deux mille ans, presque sans voitures.": "Two-thousand-year-old paving, almost no cars.",
		"Boire un verre à Monti": "A drink in Monti",
		"Le quartier où l'on traîne sur les marches.": "The neighbourhood where people linger on the steps.",
		"Les billets du Colisée": "Colosseum tickets",
		"Les billets du Vatican": "Vatican tickets",
		"Nyhavn, tôt le matin": "Nyhavn, early morning",
		"Les maisons colorées avant la foule.": "The coloured houses before the crowds.",
		"Les canaux en bateau": "The canals by boat",
		"Une heure pour comprendre la ville.": "One hour to get to know the city.",
		"Les jardins de Tivoli": "Tivoli Gardens",
		"Encore plus jolis quand les lampions s'allument.": "Even prettier when the lanterns light up.",
		"Le musée Louisiana": "The Louisiana Museum",
		"De l'art et la mer, à 40 minutes de train.": "Art and the sea, 40 minutes by train.",
		"Goûter les smørrebrød à Torvehallerne": "Try smørrebrød at Torvehallerne",
		"Un marché couvert, on choisit au comptoir.": "A covered market, you choose at the counter.",
		"Une ancienne île de chantiers, avec des stands à manger.": "A former shipyard island, with food stalls.",
		"Nørrebro à vélo": "Nørrebro by bike",
		"Cafés, friperies et parc Superkilen.": "Cafés, vintage shops and Superkilen park.",
		"Les vélos": "The bikes",
		"Fushimi Inari à l'aube": "Fushimi Inari at dawn",
		"Des milliers de portiques rouges, presque seuls.": "Thousands of red gates, almost to yourselves.",
		"La bambouseraie d'Arashiyama": "The Arashiyama bamboo grove",
		"Puis le pont et la rivière.": "Then the bridge and the river.",
		"Le Pavillon d'or": "The Golden Pavilion",
		"Il se reflète dans l'étang.": "It is reflected in the pond.",
		"Le marché Nishiki": "Nishiki Market",
		"Une longue rue couverte où tout se goûte.": "A long covered street where everything can be tasted.",
		"Gion au crépuscule": "Gion at dusk",
		"Les lanternes et les maisons de bois.": "Lanterns and wooden houses.",
		"Un bain chaud, un sento": "A hot bath, a sento",
		"Le bain de quartier, après une longue marche.": "The local bathhouse, after a long walk.",
		"Dîner le long de Pontochō": "Dinner along Pontochō",
		"Une ruelle étroite, des dizaines de petites tables.": "A narrow lane, dozens of small places.",
		"Le chemin de la Philosophie": "The Philosopher's Path",
		"Un canal bordé de cerisiers.": "A canal lined with cherry trees.",
		"Une nuit en ryokan": "A night in a ryokan",
		"Se perdre dans Cannaregio": "Get lost in Cannaregio",
		"Le quartier calme, loin de Saint-Marc.": "The quiet neighbourhood, away from St Mark's.",
		"La basilique Saint-Marc": "St Mark's Basilica",
		"Tôt, avant les groupes.": "Early, before the groups.",
		"Burano en vaporetto": "Burano by vaporetto",
		"Les maisons de toutes les couleurs.": "Houses in every colour.",
		"Manger des cicchetti debout": "Eat cicchetti standing up",
		"De petites bouchées, d'un bar à l'autre.": "Little bites, from bar to bar.",
		"La collection Peggy Guggenheim": "The Peggy Guggenheim Collection",
		"Un palais sur le Grand Canal.": "A palace on the Grand Canal.",
		"Le Lido à vélo": "The Lido by bike",
		"La plage, à dix minutes de bateau.": "The beach, ten minutes away by boat.",
		"Le pass de vaporetto": "The vaporetto pass",
		"Le Teide en téléphérique": "Mount Teide by cable car",
		"Au-dessus des nuages. Prendre une veste.": "Above the clouds. Bring a jacket.",
		"Les piscines naturelles de Garachico": "The natural pools of Garachico",
		"De la lave et de l'eau de mer.": "Lava and seawater.",
		"La forêt d'Anaga": "The Anaga forest",
		"Des sentiers dans la brume.": "Trails in the mist.",
		"Dîner dans un guachinche": "Dinner in a guachinche",
		"La table d'un vigneron, simple et bonne.": "A winemaker's table, simple and good.",
		"La plage de Las Teresitas": "Las Teresitas beach",
		"Sable clair et palmiers.": "Pale sand and palm trees.",
		"Regarder les étoiles au Teide": "Stargazing on Teide",
		"L'un des ciels les plus purs d'Europe.": "One of the clearest skies in Europe.",
		"La Laguna à pied": "La Laguna on foot",
		"Vieilles maisons, patios et cafés.": "Old houses, patios and cafés.",
		"Le téléphérique du Teide": "The Teide cable car",
		"La voiture": "The car",
		"Le Cercle d'or": "The Golden Circle",
		"Geysers, cascade et faille, en une journée.": "Geysers, a waterfall and a rift, in one day.",
		"Un bain chaud en plein air": "An outdoor hot bath",
		"Chaque village a sa piscine chauffée.": "Every village has its heated pool.",
		"Chasser les aurores": "Chase the northern lights",
		"Loin des lumières, ciel dégagé, patience.": "Away from lights, clear sky, patience.",
		"La plage noire de Reynisfjara": "Reynisfjara black beach",
		"Rester loin des vagues, elles surprennent.": "Stay well back from the waves, they surprise people.",
		"La cascade de Seljalandsfoss": "Seljalandsfoss waterfall",
		"On passe derrière l'eau.": "You can walk behind the water.",
		"Reykjavik et son église": "Reykjavik and its church",
		"Monter au clocher pour la vue.": "Go up the tower for the view.",
		"Une soupe de poisson sur le port": "Fish soup by the harbour",
		"Pour se réchauffer.": "To warm up.",
		"La voiture, avec pneus d'hiver": "The car, with winter tyres",
		"L'Alfama à pied": "Alfama on foot",
		"Monter jusqu'au château par les ruelles.": "Climb to the castle through the lanes.",
		"Les pastéis à Belém": "Pastéis in Belém",
		"Encore tièdes, puis la tour au bord du fleuve.": "Still warm, then the tower by the river.",
		"Le coucher de soleil à Graça": "Sunset in Graça",
		"Le plus haut point de vue de la ville.": "The highest viewpoint in the city.",
		"La plage à Cascais": "The beach at Cascais",
		"Trente minutes de train le long de l'eau.": "Thirty minutes by train along the water.",
		"Sintra et ses palais": "Sintra and its palaces",
		"Une journée dans la forêt.": "A day in the forest.",
		"Un soir de fado": "A fado night",
		"On se tait quand ça chante.": "Everyone goes quiet when the singing starts.",
		"Le Bairro Alto": "Bairro Alto",
		"On boit son verre dans la rue.": "Drinks are had out in the street.",
		"Le musée de l'Azulejo": "The Azulejo museum",
		"Des carreaux bleus dans un couvent.": "Blue tiles in a convent.",
		"Les billets pour Sintra": "Sintra tickets",
		"Une balade en raquettes": "A snowshoe walk",
		"Au calme, loin des pistes.": "Quiet, away from the slopes.",
		"Une fondue au refuge": "Fondue in a mountain hut",
		"On y monte à pied, on redescend en luge.": "Walk up, sledge back down.",
		"Le sauna, puis la neige": "Sauna, then snow",
		"Courage pour la deuxième partie.": "Good luck with the second part.",
		"Le premier télésiège du matin": "The first chairlift of the day",
		"La neige est à vous.": "The snow is all yours.",
		"Une après-midi jeux au coin du feu": "An afternoon of games by the fire",
		"Pour les jours de tempête.": "For stormy days.",
		"Un point de vue au coucher du soleil": "A viewpoint at sunset",
		"Prendre un thermos.": "Bring a flask.",
		"Le matériel": "The equipment",
		"Le vieux centre à pied": "The old town on foot",
		"Sans plan, le premier matin.": "No map, on the first morning.",
		"Le marché du matin": "The morning market",
		"Pour goûter ce qui se mange ici.": "To taste what people eat here.",
		"Le plus beau point de vue": "The best viewpoint",
		"Au coucher du soleil.": "At sunset.",
		"Un musée, un seul": "One museum, just one",
		"Celui dont tout le monde parle.": "The one everybody talks about.",
		"Une sortie hors de la ville": "A trip out of town",
		"Une demi-journée au vert ou à l'eau.": "Half a day in the countryside or by the water.",
		"Dîner là où mangent les habitants": "Dinner where the locals eat",
		"Demander à la personne qui vous loge.": "Ask your host.",
		"Une après-midi sans rien prévoir": "An afternoon with no plans",
		"Un café, un banc, un livre.": "A coffee, a bench, a book.",
		"Un verre dans le quartier qui bouge": "A drink in the lively part of town",
		"Suivre le bruit.": "Follow the noise.",
		"Un parc tôt le matin": "A park early in the morning",
		"La ville se réveille.": "The city wakes up.",
		"Le logement": "The accommodation",
		"pas trop cher, et où on peut parler fort": "not too expensive, and somewhere we can be loud",
		"manger quelque chose à partager": "eat something we can share",
		"un truc original, pas encore un bar": "something different, not another bar",
		"jouer à quelque chose tous ensemble": "play something all together",
		"danser un peu après": "dance a bit afterwards",
		"bien manger": "good food",
		"pas cher du tout": "really cheap",
		"un endroit calme": "somewhere quiet",
		"dehors s'il fait beau": "outside if the weather is nice",
		"de la musique": "some music",
		"du soleil et pas trop cher": "sun and not too expensive",
		"la mer, si possible": "the sea, if possible",
		"marcher et voir de belles choses": "walk and see beautiful things",
		"sortir le soir": "go out at night",
		"pas cher": "cheap",
		"du soleil": "sun",
		"du calme": "peace and quiet",
		"de la nature": "nature",
		"une grande ville": "a big city",
		"Amsterdam à vélo": "Amsterdam by bike",
		"Amsterdam": "Amsterdam",
		"Tom a loué un vélo sans freins. On l'a appris au premier pont.": "Tom rented a bike with no brakes. We found out at the first bridge.",
		"Le train des Highlands": "The Highlands train",
		"Écosse": "Scotland",
		"Quatre saisons par jour, et du thé entre chaque.": "Four seasons a day, with tea in between.",
		"Trois jours à Londres": "Three days in London",
		"Londres": "London",
		"On a tout fait à pied.": "We walked everywhere.",
		"Grenade, l'Alhambra": "Granada, the Alhambra",
		"Grenade": "Granada",
		"Levée à six heures pour avoir le palais à moi toute seule. Ça valait le réveil.": "Up at six to have the palace all to myself. Worth the alarm.",
		"Un dimanche à Marseille": "A Sunday in Marseille",
		"Marseille": "Marseille",
		"Le tour de la Corse": "Around Corsica",
		"Corse": "Corsica",
		"Dix jours, une voiture sans clim, et la plus belle eau du monde.": "Ten days, a car with no AC, and the most beautiful water in the world."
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
			},
			// un souvenir à moi, montré à deux amis qui n'y étaient pas
			etangs: {
				genre: "evenement",
				m: "adk",
				rep: {
					a: "oui",
					d: "oui",
					k: "oui"
				},
				droit: {
					d: "voir",
					k: "voir"
				}
			},
			// les souvenirs que des amis me montrent : je n'y étais pas, je les regarde
			amsterdam: {
				genre: "evenement",
				m: "kta",
				par: "k",
				rep: {
					k: "oui",
					t: "oui",
					a: "oui"
				},
				droit: { a: "voir" }
			},
			ecosse: {
				genre: "evenement",
				m: "ka",
				par: "k",
				rep: {
					k: "oui",
					a: "oui"
				},
				droit: { a: "voir" }
			},
			londres: {
				genre: "evenement",
				m: "ka",
				par: "k",
				rep: {
					k: "oui",
					a: "oui"
				},
				droit: { a: "voir" }
			},
			grenade: {
				genre: "evenement",
				m: "da",
				par: "d",
				rep: {
					d: "oui",
					a: "oui"
				},
				droit: { a: "voir" }
			},
			marseille: {
				genre: "evenement",
				m: "dfa",
				par: "d",
				rep: {
					d: "oui",
					f: "oui",
					a: "oui"
				},
				droit: { a: "voir" }
			},
			corse: {
				genre: "evenement",
				m: "fea",
				par: "f",
				rep: {
					f: "oui",
					e: "oui",
					a: "oui"
				},
				droit: { a: "voir" }
			}
		};
		const AMIS = "cdefk";
		// ---- De vraies photos des lieux qu'on propose en voyage : [Unsplash, auteur] ou [Wikimedia, auteur, licence, sa page]
		const PHOTOS_SUR_PLACE = {
			"Le Colisée et le Forum": [
				"https://upload.wikimedia.org/wikipedia/commons/thumb/d/de/Colosseo_2020.jpg/500px-Colosseo_2020.jpg",
				"FeaturedPics",
				"CC BY-SA 4.0",
				"https://commons.wikimedia.org/wiki/File:Colosseo_2020.jpg"
			],
			"Le Panthéon, puis la fontaine de Trevi": [
				"https://upload.wikimedia.org/wikipedia/commons/thumb/7/7e/Trevi_Fountain%2C_Rome%2C_Italy_2_-_May_2007.jpg/500px-Trevi_Fountain%2C_Rome%2C_Italy_2_-_May_2007.jpg",
				"Diliff",
				"CC BY 3.0",
				"https://commons.wikimedia.org/wiki/File:Trevi_Fountain,_Rome,_Italy_2_-_May_2007.jpg"
			],
			"La villa Borghèse à vélo": [
				"https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Galleria_borghese_facade.jpg/500px-Galleria_borghese_facade.jpg",
				"Alessio Damato",
				"CC BY-SA 3.0",
				"https://commons.wikimedia.org/wiki/File:Galleria_borghese_facade.jpg"
			],
			"La voie Appienne": ["1788805298945-21e397d54a6a", "Mitch Botsford"],
			"La basilique Saint-Marc": ["1670280221103-a9c23826ff68", "Nick Agee"],
			"Le Trastevere au coucher du soleil": ["1569230516306-5a8cb5586399", "Fineas Anton"],
			"La chapelle Sixtine": ["1531572753322-ad063cecc140", "Caleb Miller"],
			"Fushimi Inari à l'aube": ["1558862107-d49ef2a04d72", "David Emrich"],
			"La bambouseraie d'Arashiyama": ["1632923754832-60642c12a7ed", "Thuy Duong Nguyen"],
			"Le Pavillon d'or": ["1610265082060-7234c9de51ab", "Aibolat Askhar"],
			"Gion au crépuscule": ["1624253346805-df69ad2b3d7f", "Roméo A."],
			"Burano en vaporetto": ["1596654907159-de3d9c049af2", "Tjaard Krusch"],
			"Les jardins de Tivoli": ["1659628990613-0b704674dd44", "Rocío Perera"],
			"La plage de Las Teresitas": ["1605182054023-17d71f44aa11", "Maxim Berg"],
			"Le Teide en téléphérique": ["1602521715918-e50cc83f7326", "Hert Niks"]
		};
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
			annecy11: "1610907083431-d36d8947c8e2",
			amsterdam0: "1534351590666-13e3e96b5017",
			amsterdam1: "1584003564911-a7a321c84e1c",
			amsterdam2: "1468436385273-8abca6dfd8d3",
			amsterdam3: "1512470876302-972faa2aa9a4",
			corse0: "1534796211361-b8f9db468e8e",
			corse1: "1545129228-7a804588bf8e",
			corse2: "1551866265-f7ded2277666",
			corse3: "1545129228-886291dac46f",
			corse4: "1764451273247-d52370e54367",
			ecosse0: "1505832018823-50331d70d237",
			ecosse1: "1470071459604-3b5ec3a7fe05",
			ecosse2: "1472214103451-9374bd1c798e",
			londres0: "1533929736458-ca588d08c8be",
			londres1: "1505761671935-60b3a7427bad",
			londres2: "1526129318478-62ed807ebdf9",
			londres3: "1513635269975-59663e0ac1ad",
			grenade0: "1564740603199-5f56138c6679",
			grenade1: "1564697546537-e71eb2aaad1b",
			grenade2: "1788453854230-3e4c9bb0478b",
			grenade3: "1743244410814-f4cea79f6238",
			grenade4: "1758581785562-01d34df09807",
			grenade5: "1538374213234-9bff0f021f94",
			marseille0: "1566838217578-1903568a76d9"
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
				"etangs",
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
			],
			// Ce que des amis me montrent
			[
				"amsterdam",
				"souvenirs/amsterdam",
				{
					titre: "Amsterdam à vélo",
					lieu: "Amsterdam",
					date: "@-19",
					fin: "@-17",
					mot: "Tom a loué un vélo sans freins. On l'a appris au premier pont.",
					ph: ["amsterdam", 4]
				}
			],
			[
				"ecosse",
				"souvenirs/ecosse",
				{
					titre: "Le train des Highlands",
					lieu: "Écosse",
					date: "@-103",
					fin: "@-98",
					mot: "Quatre saisons par jour, et du thé entre chaque.",
					ph: ["ecosse", 3]
				}
			],
			[
				"londres",
				"souvenirs/londres",
				{
					titre: "Trois jours à Londres",
					lieu: "Londres",
					date: "@-420",
					fin: "@-418",
					mot: "On a tout fait à pied.",
					ph: ["londres", 4]
				}
			],
			[
				"grenade",
				"souvenirs/grenade",
				{
					titre: "Grenade, l'Alhambra",
					lieu: "Grenade",
					date: "@-37",
					fin: "@-34",
					mot: "Levée à six heures pour avoir le palais à moi toute seule. Ça valait le réveil.",
					ph: [
						"grenade",
						6,
						1
					]
				}
			],
			[
				"marseille",
				"souvenirs/marseille",
				{
					titre: "Un dimanche à Marseille",
					lieu: "Marseille",
					date: "@-91",
					ph: ["marseille", 1]
				}
			],
			[
				"corse",
				"souvenirs/corse",
				{
					titre: "Le tour de la Corse",
					lieu: "Corse",
					date: "@-128",
					fin: "@-119",
					mot: "Dix jours, une voiture sans clim, et la plus belle eau du monde.",
					ph: ["corse", 5]
				}
			]
		];
		// Qui a mis un cœur sur quoi
		const COEURS = "e0:b,e1:ab,e5:ab,e7:b,safran:ab,comete:b,grimpe:b,g0:acdef,g1:bcd,g2:ce,volcan:cdf,flipper:abcef,manoir:bcde,f0:abh,moulin:bgh,stade:kt,nori-retour:ab,tablee-retour:abcd,b1-retour:ab,b4-retour:b,l1-retour:abcf,idee-s0:ab,idee-s2:b,idee-g0:bcd,idee-g1:acdef,idee-r0:c,rando:d,amsterdam:a";
		// ---- Un souvenir qu'Inès vient de partager avec moi
		const RECU = {
			de: "d",
			// Je n'y étais pas : je pourrai le voir et l'aimer, rien d'autre
			droit: "voir",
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
		// « ?sans-amis » : personne ne m'a encore rien montré
		const SANS_AMIS = /[?&]sans-amis/.test(location.search);
		if (SANS_AMIS) {
			for (const [k, { droit }] of Object.entries(ESPACES)) if (droit?.a === "voir") {
				delete ESPACES[k];
				for (let i = EXEMPLES.length; i--;) if (EXEMPLES[i][0] === k) EXEMPLES.splice(i, 1);
			}
		}
		// ---- Les adresses que Zoé et Inès montrent à leurs amis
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
		}, {
			de: "d",
			ville: "Copenhague",
			lieux: [
				{
					nom: "Kaffe Havfrue",
					type: "cafe",
					cuisine: "Café et brioches",
					lieu: "Copenhague",
					fav: true
				},
				{
					nom: "Spisehus Nord",
					type: "resto",
					cuisine: "Poisson",
					lieu: "Copenhague"
				},
				{
					nom: "Bar Lanterne",
					type: "bar",
					cuisine: "Cocktails",
					lieu: "Copenhague",
					fav: true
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
			// Ceux qui ont déjà dit leur envie (voir SOUHAITS, dans idees.js)
			souhaits: "cd",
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
		// Les réponses de l'aide dans la démo. Rien n'est cherché en ligne : les adresses de Paris sont inventées, comme les gens.
		// Dans la vraie app, c'est la fonction « aide » qui répondra, avec des lieux qui existent.
		// ---- Ce qu'une phrase demande : [mot, comment on le dit, est-ce une chose à faire ?]
		const DEMANDES = [
			[
				"jap",
				/japon|sushi|ramen|japanese/,
				1
			],
			[
				"ital",
				/ital|pizz|p[aâ]tes|pasta/,
				1
			],
			[
				"oriental",
				/orient|libanais|couscous|tajine|leban|middle east/,
				1
			],
			[
				"karaoke",
				/karaok|chanter|sing/,
				1
			],
			[
				"techno",
				/techno/,
				1
			],
			[
				"brunch",
				/brunch|petit.?d[eé]j|breakfast/,
				1
			],
			[
				"manger",
				/mang|resto|d[iî]n|d[eé]jeun|cuisine|\beat|dinner|lunch|food|restaurant|bouffe|partager|share/,
				1
			],
			[
				"verre",
				/verre|\bbar|cocktail|\bvin|ap[eé]ro|boire|drink|wine|\bpub/,
				1
			],
			[
				"cafe",
				/caf[eé]|coffee|\bth[eé]\b|\btea\b|go[uû]ter/,
				1
			],
			[
				"danser",
				/dans[eo]|danc|club|bo[iî]te|techno|\bdj/,
				1
			],
			[
				"musique",
				/musique|music|concert|jazz|live/,
				1
			],
			[
				"expo",
				/expo|mus[eé]e|museum|exhibition|\bart\b|galerie/,
				1
			],
			[
				"spectacle",
				/th[eé][aâ]tre|theater|spectacle|show|stand.?up|humour|com[eé]d/,
				1
			],
			[
				"dehors",
				/dehors|balade|marche|parc|jardin|outside|outdoor|walk|park|nature|pique|picnic/,
				1
			],
			[
				"jeu",
				/\bjeu|jou[eo]|game|\bplay|bowling|escape|arcade/,
				1
			],
			[
				"atelier",
				/atelier|cr[eé]er|c[eé]ramique|poterie|cours|workshop|class|pottery|apprendre|learn|mains/,
				1
			],
			[
				"detente",
				/d[eé]ten|spa|hammam|massage|relax|bain/,
				1
			],
			["calme", /calme|tranquille|parler(?! fort)|quiet|calm|cosy|cozy|talk/],
			["festif", /festif|bruyant|f[eê]te|parler fort|loud|party|ambiance|lively/],
			["date", /amoureux|romanti|\bdate\b|en t[eê]te|jade|(?:à|a) deux|for two/],
			["anniv", /anniv|birthday|f[eê]ter|celebrat/],
			["bande", /bande|amis|potes|copains|friends|ensemble|together|groupe|group/],
			["enfants", /enfant|famille|kid|child|family/],
			["pluie", /pluie|pleut|rain|au chaud|int[eé]rieur|indoor|froid|cold/],
			["original", /original|insolite|diff[eé]rent|chang|unusual|surpr|jamais fait/],
			["terrasse", /terrasse|terrace|soleil|sunny/],
			["vege", /v[eé]g[eé]|vegan|vegetar/],
			["chic", /chic|gastro|fancy|classe/],
			["tard", /tard|minuit|\bnuit|late|midnight/],
			["pascher", /pas (?:trop |tr[eè]s )?cher|gratuit|petit budget|cheap|free|not (?:too )?expensive|inexpensive/]
		];
		// [mot, comment on le dit] pour une destination ou un voyage
		const DEMANDES_VOYAGE = [
			["soleil", /soleil|chaud|sun|warm|hot/],
			["mer", /\bmer\b|plage|\bsea\b|beach|baign|swim/],
			["plage", /plage|beach|baign|swim|\bmer\b|\bsea\b/],
			["manger", /mang|cuisine|resto|bouffe|food|eat/],
			["sortir", /sortir|f[eê]te|dans|\bbar|nuit|soir[eé]e|night|party|go out/],
			["marcher", /march|balade|rando|walk|hik|v[eé]lo|bike/],
			["culture", /mus[eé]e|culture|histoire|monument|expo|museum|history|belles choses|beautiful|\bart\b/],
			["nature", /nature|vert|for[eê]t|montagne|mountain|forest|rando/],
			["montagne", /montagne|mountain|ski/],
			["calme", /calme|repos|tranquille|quiet|rest|peace|calm/],
			["detente", /d[eé]ten|repos|calme|spa|relax|bain|rest\b|quiet/],
			["ville", /ville|city/],
			["train", /train|sans avion|pas loin|no fl|close by/],
			["pascher", /pas (?:trop |tr[eè]s )?cher|petit budget|cheap|not (?:too )?expensive/]
		];
		// ---- Des adresses inventées : [nom, type, genre, où, prix par personne, ce qu'on y trouve, dessin, pourquoi]
		const ADRESSES = [
			[
				"Le Petit Murmure",
				"resto",
				"Bistrot",
				"Paris 11e",
				32,
				"manger bistrot calme date anniv",
				"bistrot",
				"Dix tables, pas de musique, et un gâteau si on prévient la veille."
			],
			[
				"Table Safran",
				"resto",
				"Cuisine orientale",
				"Paris 10e",
				24,
				"manger oriental partager bande vege",
				"tajine",
				"De grands plats au milieu de la table. Facile à six."
			],
			[
				"Nouilles Minuit",
				"resto",
				"Ramen",
				"Paris 2e",
				14,
				"manger jap pascher tard",
				"ramen",
				"Un bol qui réchauffe, servi jusqu'à minuit."
			],
			[
				"Le Bol Tranquille",
				"resto",
				"Soupes et tartines",
				"Paris 3e",
				17,
				"manger calme pascher date vege pluie",
				"cuisiner",
				"Une petite salle, des bougies, et une soupe qui change chaque jour."
			],
			[
				"Crêperie du Phare",
				"resto",
				"Crêpes",
				"Paris 14e",
				18,
				"manger calme pascher enfants date bande",
				"bistrot",
				"Des box en bois où l'on s'entend parler, même le samedi."
			],
			[
				"Sushi Tsubame",
				"resto",
				"Japonais",
				"Paris 9e",
				38,
				"manger jap calme date",
				"sushi",
				"Huit places au comptoir, face au chef."
			],
			[
				"Pizzeria Mezzaluna",
				"resto",
				"Pizza au feu de bois",
				"Paris 18e",
				16,
				"manger ital pascher bande enfants terrasse",
				"pizza",
				"Grandes tables, pizzas à partager, addition légère."
			],
			[
				"Trattoria Pomodoro",
				"resto",
				"Italien",
				"Paris 5e",
				27,
				"manger ital date bande",
				"table",
				"Des pâtes faites le matin même, dans une salle en briques."
			],
			[
				"Le Potager d'en Haut",
				"resto",
				"Végétarien",
				"Paris 20e",
				22,
				"manger vege calme terrasse",
				"table",
				"Tout vient du jardin sur le toit. La carte change chaque semaine."
			],
			[
				"La Grande Occasion",
				"resto",
				"Gastronomique",
				"Paris 8e",
				85,
				"manger date anniv chic calme",
				"gourmet",
				"Pour une vraie fête : un menu surprise et une vue sur les toits."
			],
			[
				"Café des Lève-tard",
				"cafe",
				"Brunch",
				"Paris 11e",
				19,
				"cafe manger brunch jour bande enfants",
				"brunch",
				"Brunch jusqu'à 16 h, sans réserver."
			],
			[
				"Salon Bergamote",
				"cafe",
				"Thé et gâteaux",
				"Paris 6e",
				12,
				"cafe calme jour pluie pascher date",
				"cafe",
				"Des fauteuils profonds et personne ne presse personne."
			],
			[
				"Bar Pénombre",
				"bar",
				"Cocktails",
				"Paris 3e",
				13,
				"verre date calme soir original",
				"bar",
				"On entre par la bibliothèque. Lumière basse, on s'entend parler."
			],
			[
				"La Cave à Ciel Ouvert",
				"bar",
				"Bar à vin",
				"Paris 19e",
				9,
				"verre terrasse calme pascher bande",
				"vin",
				"Verres à partir de 5 € et planches à partager dans une cour."
			],
			[
				"Le Comptoir Disco",
				"bar",
				"Bar dansant",
				"Paris 11e",
				10,
				"verre danser festif bande soir pascher",
				"danse",
				"On commence assis, on finit debout. Entrée libre."
			],
			[
				"Club Horizon",
				"club",
				"House et disco",
				"Paris 13e",
				18,
				"danser festif tard bande",
				"club",
				"Un vieux bateau, deux pistes, ouvert jusqu'à 6 h."
			],
			[
				"Entrepôt 23",
				"club",
				"Techno",
				"Paris 18e",
				15,
				"danser festif tard techno",
				"platine",
				"Un bon son, peu de lumière, et pas de téléphone sur la piste."
			],
			[
				"Cave du Contretemps",
				"culture",
				"Concert de jazz",
				"Paris 5e",
				20,
				"musique date calme soir pluie",
				"jazz",
				"Un trio chaque soir à 21 h, à deux mètres de ta table."
			],
			[
				"La Petite Scène",
				"culture",
				"Concerts",
				"Paris 20e",
				12,
				"musique bande festif pascher soir pluie",
				"concert",
				"De nouveaux groupes chaque jeudi, dans une salle de 150 places."
			],
			[
				"Halle aux Couleurs",
				"culture",
				"Exposition",
				"Paris 12e",
				0,
				"expo pluie jour pascher calme enfants",
				"expo",
				"Gratuit, au chaud, et on fait le tour en une heure."
			],
			[
				"Musée des Curiosités",
				"culture",
				"Musée",
				"Paris 4e",
				11,
				"expo pluie jour original date",
				"expo",
				"Des objets impossibles et une salle qu'on visite dans le noir."
			],
			[
				"Théâtre du Rideau Bleu",
				"culture",
				"Théâtre",
				"Paris 14e",
				26,
				"spectacle pluie soir date rire",
				"scene",
				"Une comédie d'une heure et quart. On sort avant 21 h pour dîner."
			],
			[
				"Le Rire Jaune",
				"culture",
				"Stand-up",
				"Paris 10e",
				15,
				"spectacle rire bande soir pascher pluie",
				"scene",
				"Six humoristes, dix minutes chacun. Aucun temps mort."
			],
			[
				"Atelier Terre Douce",
				"autre",
				"Céramique",
				"Paris 11e",
				45,
				"atelier calme date pluie jour original",
				"atelier",
				"Deux heures pour faire un bol. On le récupère cuit après."
			],
			[
				"La Cuisine d'Aïko",
				"autre",
				"Cours de cuisine",
				"Paris 15e",
				55,
				"atelier manger jap date bande original",
				"cuisiner",
				"On apprend les gyozas, puis on mange tout."
			],
			[
				"Le Dé Pipé",
				"autre",
				"Jeux de société",
				"Paris 5e",
				8,
				"jeu pascher bande pluie verre enfants",
				"plateau",
				"400 jeux, et quelqu'un pour expliquer les règles."
			],
			[
				"Arcade Pixel",
				"autre",
				"Jeux d'arcade",
				"Paris 10e",
				12,
				"jeu bande festif pascher pluie enfants",
				"arcade",
				"Bornes à volonté après 18 h. Les perdants paient le verre."
			],
			[
				"Le Manoir sans Clé",
				"autre",
				"Escape game",
				"Paris 9e",
				29,
				"jeu bande original pluie",
				"enigme",
				"Une heure pour sortir, de trois à six joueurs."
			],
			[
				"Karaoké Velours",
				"autre",
				"Karaoké",
				"Paris 2e",
				14,
				"jeu karaoke musique bande festif anniv soir",
				"karaoke",
				"Un salon privé : seuls les amis entendent."
			],
			[
				"La Halle du Quai",
				"resto",
				"Halle à manger",
				"Paris 13e",
				15,
				"manger partager jeu danser festif bande pascher original pluie soir",
				"table",
				"Six cuisines, de grandes tables, des baby-foots, et un DJ à partir de 22 h."
			],
			[
				"Le Préau",
				"bar",
				"Bar dans une école",
				"Paris 19e",
				12,
				"verre manger partager jeu danser bande festif pascher original soir",
				"jeu",
				"Planches à partager, jeux dans les classes, et on danse dans le gymnase."
			],
			[
				"La Cantine des Joueurs",
				"autre",
				"Dîner et jeux",
				"Paris 10e",
				18,
				"manger partager jeu calme bande pascher original pluie enfants",
				"plateau",
				"On dîne, puis la table se transforme en plateau de jeu. On s'entend parler."
			],
			[
				"Bowling des Étoiles",
				"autre",
				"Bowling",
				"Paris 17e",
				13,
				"jeu bande enfants pascher pluie",
				"pingpong",
				"Deux parties et des frites. Les scores restent affichés."
			],
			[
				"Jardin des Trois Ponts",
				"nature",
				"Balade",
				"Paris 19e",
				0,
				"dehors calme pascher jour date enfants",
				"balade",
				"Une heure de marche, un étang, et un kiosque à crêpes au bout."
			],
			[
				"Les Barques du Lac",
				"nature",
				"Barque",
				"Paris 12e",
				9,
				"dehors date pascher jour original",
				"bateau",
				"On rame à deux, une île à faire tranquillement le tour."
			],
			[
				"Pique-nique au Belvédère",
				"nature",
				"Pique-nique",
				"Paris 20e",
				0,
				"dehors manger bande pascher jour terrasse",
				"nature",
				"La plus belle vue pour le prix d'une baguette."
			],
			[
				"Hammam des Brumes",
				"detente",
				"Hammam",
				"Paris 18e",
				35,
				"detente calme pluie date",
				"hammam",
				"Deux heures au chaud, thé à la menthe compris."
			],
			[
				"Bains Coquillage",
				"detente",
				"Spa",
				"Paris 4e",
				60,
				"detente calme date chic anniv",
				"detente",
				"Un bassin rien que pour vous, réservé à l'heure."
			]
		];
		// ---- Des destinations : [nom, pays, ce qu'on y trouve, pourquoi]
		const DESTINATIONS = [
			[
				"Lisbonne",
				"Portugal",
				"ville soleil manger sortir marcher pascher mer",
				"Du soleil, la mer à trente minutes en train, et on mange bien pour pas cher."
			],
			[
				"Naples",
				"Italie",
				"ville soleil manger pascher culture mer",
				"Les meilleures pizzas, Pompéi, et des îles à une heure de bateau."
			],
			[
				"Séville",
				"Espagne",
				"ville soleil manger sortir pascher culture calme",
				"Des tapas, des orangers, et des soirées qui commencent tard."
			],
			[
				"Athènes",
				"Grèce",
				"ville soleil culture sortir mer pascher manger",
				"L'Acropole le matin, la plage en tram l'après-midi."
			],
			[
				"Marseille",
				"France",
				"mer soleil nature marcher train manger sortir",
				"Les calanques à pied, un bain, et trois heures de train depuis Paris."
			],
			[
				"Annecy",
				"France",
				"nature calme marcher train montagne lac",
				"Un lac où l'on nage, des montagnes autour, et tout se fait à vélo."
			],
			[
				"Belle-Île",
				"Bretagne",
				"mer nature calme marcher train plage",
				"Un sentier fait tout le tour de l'île. Très peu de voitures."
			],
			[
				"Berlin",
				"Allemagne",
				"ville sortir culture pascher",
				"On danse tard, on brunche tard, et les musées sont immenses."
			],
			[
				"Budapest",
				"Hongrie",
				"ville pascher detente sortir culture calme",
				"Des bains chauds le jour, des bars en ruine le soir."
			],
			[
				"Crète",
				"Grèce",
				"mer plage soleil calme nature manger marcher",
				"Des plages, des gorges à descendre à pied, et des tavernes sur l'eau."
			]
		];
		// ---- Des idées par ville : [comment on la reconnaît, [quoi, détail, moment, ce que c'est], à réserver]. La dernière va partout.
		const SUR_PLACE = [
			[
				/rome/,
				[
					[
						"Le Colisée et le Forum",
						"Arriver à l'ouverture, il fait plus frais.",
						"matin",
						"culture marcher"
					],
					[
						"Le Trastevere au coucher du soleil",
						"Ruelles, places, et un verre dehors.",
						"soir",
						"marcher sortir manger"
					],
					[
						"La chapelle Sixtine",
						"Dans les musées du Vatican.",
						"matin",
						"culture"
					],
					[
						"La villa Borghèse à vélo",
						"Un grand parc, et la vue depuis le Pincio.",
						"aprem",
						"nature marcher detente"
					],
					[
						"Le Panthéon, puis la fontaine de Trevi",
						"Tout se fait à pied.",
						"aprem",
						"culture marcher"
					],
					[
						"Un marché du matin à Testaccio",
						"Pour goûter de tout, debout.",
						"matin",
						"manger"
					],
					[
						"Monter au Janicule",
						"Toute la ville d'un coup.",
						"soir",
						"marcher nature"
					],
					[
						"La voie Appienne",
						"Des pavés de deux mille ans, presque sans voitures.",
						"aprem",
						"marcher nature culture"
					],
					[
						"Boire un verre à Monti",
						"Le quartier où l'on traîne sur les marches.",
						"soir",
						"sortir"
					],
					[
						"Un café debout, piazza Farnese",
						"Au comptoir, comme les Romains.",
						"matin",
						"manger detente"
					],
					[
						"Les thermes de Caracalla",
						"Immenses, et bien plus calmes que le Forum.",
						"aprem",
						"culture"
					],
					[
						"Dîner dans le Ghetto",
						"Pour les artichauts à la juive.",
						"soir",
						"manger"
					]
				],
				["Les billets du Colisée", "Les billets du Vatican"]
			],
			[
				/copenhag/,
				[
					[
						"Nyhavn, tôt le matin",
						"Les maisons colorées avant la foule.",
						"matin",
						"marcher culture"
					],
					[
						"Les canaux en bateau",
						"Une heure pour comprendre la ville.",
						"aprem",
						"culture detente"
					],
					[
						"Les jardins de Tivoli",
						"Encore plus jolis quand les lampions s'allument.",
						"soir",
						"sortir detente"
					],
					[
						"Le musée Louisiana",
						"De l'art et la mer, à 40 minutes de train.",
						"aprem",
						"culture nature"
					],
					[
						"Goûter les smørrebrød à Torvehallerne",
						"Un marché couvert, on choisit au comptoir.",
						"matin",
						"manger"
					],
					[
						"Refshaleøen",
						"Une ancienne île de chantiers, avec des stands à manger.",
						"soir",
						"manger sortir"
					],
					[
						"Nørrebro à vélo",
						"Cafés, friperies et parc Superkilen.",
						"aprem",
						"marcher"
					]
				],
				["Les vélos"]
			],
			[
				/kyoto/,
				[
					[
						"Fushimi Inari à l'aube",
						"Des milliers de portiques rouges, presque seuls.",
						"matin",
						"marcher culture nature"
					],
					[
						"La bambouseraie d'Arashiyama",
						"Puis le pont et la rivière.",
						"matin",
						"nature marcher"
					],
					[
						"Le Pavillon d'or",
						"Il se reflète dans l'étang.",
						"aprem",
						"culture"
					],
					[
						"Le marché Nishiki",
						"Une longue rue couverte où tout se goûte.",
						"aprem",
						"manger"
					],
					[
						"Gion au crépuscule",
						"Les lanternes et les maisons de bois.",
						"soir",
						"marcher culture"
					],
					[
						"Un bain chaud, un sento",
						"Le bain de quartier, après une longue marche.",
						"soir",
						"detente"
					],
					[
						"Dîner le long de Pontochō",
						"Une ruelle étroite, des dizaines de petites tables.",
						"soir",
						"manger sortir"
					],
					[
						"Le chemin de la Philosophie",
						"Un canal bordé de cerisiers.",
						"aprem",
						"marcher nature detente"
					]
				],
				["Une nuit en ryokan"]
			],
			[
				/venise|venice/,
				[
					[
						"Se perdre dans Cannaregio",
						"Le quartier calme, loin de Saint-Marc.",
						"matin",
						"marcher"
					],
					[
						"La basilique Saint-Marc",
						"Tôt, avant les groupes.",
						"matin",
						"culture"
					],
					[
						"Burano en vaporetto",
						"Les maisons de toutes les couleurs.",
						"aprem",
						"marcher culture"
					],
					[
						"Manger des cicchetti debout",
						"De petites bouchées, d'un bar à l'autre.",
						"soir",
						"manger sortir"
					],
					[
						"La collection Peggy Guggenheim",
						"Un palais sur le Grand Canal.",
						"aprem",
						"culture"
					],
					[
						"Le Lido à vélo",
						"La plage, à dix minutes de bateau.",
						"aprem",
						"nature plage detente"
					]
				],
				["Le pass de vaporetto"]
			],
			[
				/tenerife|canar/,
				[
					[
						"Le Teide en téléphérique",
						"Au-dessus des nuages. Prendre une veste.",
						"matin",
						"nature marcher"
					],
					[
						"Les piscines naturelles de Garachico",
						"De la lave et de l'eau de mer.",
						"aprem",
						"plage nature detente"
					],
					[
						"La forêt d'Anaga",
						"Des sentiers dans la brume.",
						"matin",
						"marcher nature"
					],
					[
						"Dîner dans un guachinche",
						"La table d'un vigneron, simple et bonne.",
						"soir",
						"manger"
					],
					[
						"La plage de Las Teresitas",
						"Sable clair et palmiers.",
						"aprem",
						"plage detente"
					],
					[
						"Regarder les étoiles au Teide",
						"L'un des ciels les plus purs d'Europe.",
						"soir",
						"nature"
					],
					[
						"La Laguna à pied",
						"Vieilles maisons, patios et cafés.",
						"aprem",
						"culture marcher"
					]
				],
				["Le téléphérique du Teide", "La voiture"]
			],
			[
				/islande|iceland/,
				[
					[
						"Le Cercle d'or",
						"Geysers, cascade et faille, en une journée.",
						"matin",
						"nature"
					],
					[
						"Un bain chaud en plein air",
						"Chaque village a sa piscine chauffée.",
						"aprem",
						"detente"
					],
					[
						"Chasser les aurores",
						"Loin des lumières, ciel dégagé, patience.",
						"soir",
						"nature"
					],
					[
						"La plage noire de Reynisfjara",
						"Rester loin des vagues, elles surprennent.",
						"matin",
						"nature marcher"
					],
					[
						"La cascade de Seljalandsfoss",
						"On passe derrière l'eau.",
						"aprem",
						"nature marcher"
					],
					[
						"Reykjavik et son église",
						"Monter au clocher pour la vue.",
						"aprem",
						"culture marcher"
					],
					[
						"Une soupe de poisson sur le port",
						"Pour se réchauffer.",
						"soir",
						"manger"
					]
				],
				["La voiture, avec pneus d'hiver"]
			],
			[
				/lisbon/,
				[
					[
						"L'Alfama à pied",
						"Monter jusqu'au château par les ruelles.",
						"matin",
						"marcher culture"
					],
					[
						"Les pastéis à Belém",
						"Encore tièdes, puis la tour au bord du fleuve.",
						"matin",
						"manger culture"
					],
					[
						"Le coucher de soleil à Graça",
						"Le plus haut point de vue de la ville.",
						"soir",
						"marcher"
					],
					[
						"La plage à Cascais",
						"Trente minutes de train le long de l'eau.",
						"aprem",
						"plage detente nature"
					],
					[
						"Sintra et ses palais",
						"Une journée dans la forêt.",
						"aprem",
						"culture nature marcher"
					],
					[
						"Un soir de fado",
						"On se tait quand ça chante.",
						"soir",
						"culture sortir"
					],
					[
						"Le Bairro Alto",
						"On boit son verre dans la rue.",
						"soir",
						"sortir"
					],
					[
						"Le musée de l'Azulejo",
						"Des carreaux bleus dans un couvent.",
						"aprem",
						"culture"
					]
				],
				["Les billets pour Sintra"]
			],
			[
				/ski|norv|norway|alpes|alps|montagne|chamonix|cabane/,
				[
					[
						"Une balade en raquettes",
						"Au calme, loin des pistes.",
						"matin",
						"nature marcher"
					],
					[
						"Une fondue au refuge",
						"On y monte à pied, on redescend en luge.",
						"soir",
						"manger"
					],
					[
						"Le sauna, puis la neige",
						"Courage pour la deuxième partie.",
						"soir",
						"detente"
					],
					[
						"Le premier télésiège du matin",
						"La neige est à vous.",
						"matin",
						"nature"
					],
					[
						"Une après-midi jeux au coin du feu",
						"Pour les jours de tempête.",
						"aprem",
						"detente"
					],
					[
						"Un point de vue au coucher du soleil",
						"Prendre un thermos.",
						"aprem",
						"nature marcher"
					]
				],
				["Le matériel"]
			],
			[
				/(?:)/,
				[
					[
						"Le vieux centre à pied",
						"Sans plan, le premier matin.",
						"matin",
						"marcher culture"
					],
					[
						"Le marché du matin",
						"Pour goûter ce qui se mange ici.",
						"matin",
						"manger"
					],
					[
						"Le plus beau point de vue",
						"Au coucher du soleil.",
						"soir",
						"marcher nature"
					],
					[
						"Un musée, un seul",
						"Celui dont tout le monde parle.",
						"aprem",
						"culture"
					],
					[
						"Une sortie hors de la ville",
						"Une demi-journée au vert ou à l'eau.",
						"aprem",
						"nature plage"
					],
					[
						"Dîner là où mangent les habitants",
						"Demander à la personne qui vous loge.",
						"soir",
						"manger"
					],
					[
						"Une après-midi sans rien prévoir",
						"Un café, un banc, un livre.",
						"aprem",
						"detente"
					],
					[
						"Un verre dans le quartier qui bouge",
						"Suivre le bruit.",
						"soir",
						"sortir"
					],
					[
						"Un parc tôt le matin",
						"La ville se réveille.",
						"matin",
						"nature detente"
					]
				],
				["Le logement"]
			]
		];
		// ---- Ce que chaque ami a envie de faire, dans un salon
		const SOUHAITS = {
			sortie: {
				c: "pas trop cher, et où on peut parler fort",
				d: "manger quelque chose à partager",
				b: "un truc original, pas encore un bar",
				f: "jouer à quelque chose tous ensemble",
				e: "danser un peu après",
				k: "bien manger",
				t: "pas cher du tout",
				g: "un endroit calme",
				h: "dehors s'il fait beau",
				n: "de la musique"
			},
			voyage: {
				c: "du soleil et pas trop cher",
				d: "bien manger",
				b: "la mer, si possible",
				f: "marcher et voir de belles choses",
				e: "sortir le soir",
				k: "pas cher",
				t: "du soleil",
				g: "du calme",
				h: "de la nature",
				n: "une grande ville"
			}
		};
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
				...c === "souvenirs" ? avecPhotos(d, E.get(CLE[e]).genre === "evenement" ? E.get(CLE[e]).par : MOI) : d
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
			if (l) for (const c of qui) poser(l.e, `coeurs/${cible}--${idDe(c)}`, {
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
				lieux: [],
				souhaits: new Map([...SALON.souhaits].map((q) => [idDe(q), dire(SOUHAITS.sortie[q])]))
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
					souhaits: [...s.souhaits].map(([p, x]) => ({
						p,
						x
					})),
					accord: !!s.accord,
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
				partages: recu && !SANS_AMIS && !E.get(recu.e).m.has(MOI) ? [{
					id: recu.id,
					de: P[idDe(RECU.de)].prenom,
					droit: RECU.droit,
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
			photos_des_messages: ({ photos }) => photos.filter((p) => [...CONVS.values()].some((c) => c.messages.some((x) => x.d?.p === p || x.d?.m === p))),
			message_album: ({ m, oui }) => CONVS.forEach((c) => c.messages.forEach((x) => x.i === m && (oui ? x.d.album = 1 : delete x.d.album))),
			salon_ouvrir: ({ titre, genre, gens }) => {
				const e = espace("salon", titre, MOI, [MOI]), c = ouvrirConv(e, "", { salon: {
					titre,
					genre,
					tour: 1,
					cree: Date.now(),
					invites: [...gens],
					lieux: [],
					souhaits: new Map()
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
			souhait_dire: ({ c, texte }) => {
				const v = conv(c);
				if (!v.salon) throw "salon_fini";
				if (texte) v.salon.souhaits.set(MOI, texte);
				else v.salon.souhaits.delete(MOI);
				if (texte) souhaiterApresMoi(v);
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
				// Un peu plus tard, la première personne aime ce qu'on lui montre.
				if (droit === "voir") plusTard(9e3, () => cles.forEach((k, n) => {
					const id = k.split("/")[1];
					if (E.get(L[n]).m.has(gens[0])) poser(L[n], `coeurs/${id}--${gens[0]}`, {
						envie: id,
						qui: gens[0],
						quand: Date.now()
					});
				}));
				return gens.length;
			},
			partage_lien: ({ cles }) => (cles.map(ouvrirMoment), "demo" + neuf().slice(0, 8)),
			partage_voir: () => null,
			partage_repondre: ({ choix }) => {
				if (!recu) throw "invitation_perimee";
				if (choix?.length) E.get(recu.e).m.set(MOI, {
					reponse: "oui",
					droit: RECU.droit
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
			// Un lieu trouvé d'après leurs envies : ceux à qui il va changent d'avis.
			const pour = c.salon.lieux.find((l) => l.id === lieu)?.infos.pour ?? [];
			const change = (p) => pour.includes(p) && !c.salon.lieux.some((l) => l.id === lieu && l.v.has(p));
			const reste = [...E.get(c.e).m.keys()].filter((p) => p !== MOI && (change(p) || !c.salon.lieux.some((l) => l.v.has(p))));
			reste.forEach((p, n) => plusTard(3e3 + n * 1700, () => c.salon && (change(p) || !c.salon.lieux.some((l) => l.v.has(p))) && voter(c, p, lieu)));
		}
		// J'ai dit mon envie : ceux qui n'avaient rien dit disent la leur
		function souhaiterApresMoi(c) {
			const lettre = (p) => String.fromCharCode(Number.parseInt(p.slice(-2), 16));
			[...E.get(c.e).m.keys()].filter((p) => !c.salon.souhaits.has(p)).forEach((p, n) => plusTard(1800 + n * 1500, () => {
				const texte = SOUHAITS[c.salon?.genre]?.[lettre(p)];
				if (texte && !c.salon.souhaits.has(p)) c.salon.souhaits.set(p, dire(texte));
			}));
		}
		// ---- L'aide : elle lit la phrase, et choisit dans idees.js
		const SANS = /(?:pas encore|pas (?:un|une|de)|surtout pas|sans|not (?:a|an|another)|no|without) (?:une? )?[\p{L}-]+/giu;
		/** Ce que demande une phrase : ce qu'on veut faire (fort), et comment (moins fort). */
		const comprendre = (texte, voyage) => {
			const dit = voyage ? texte.toLowerCase() : texte.toLowerCase().replace(SANS, "");
			const mots = (voyage ? DEMANDES_VOYAGE : DEMANDES).filter(([, motif]) => motif.test(dit));
			const euros = Number(/(\d+)\s*(?:€|euros?)/i.exec(dit)?.[1] ?? 0);
			return {
				choses: mots.filter((m) => m[2]).map(([mot]) => mot),
				envies: mots.map(([mot]) => mot),
				budget: euros && (/\b(?:deux|two)\b/.test(dit) ? euros / 2 : euros),
				quartier: /\b(\d{1,2})(?:e|er|ème|th)\b/.exec(dit)?.[1]
			};
		};
		const HIVER = [
			10,
			11,
			0,
			1,
			2
		].includes(new Date().getMonth());
		const noter = (tags, { choses, envies }) => {
			const la = tags.split(" "), dehorsEnHiver = HIVER && la.includes("dehors") && !envies.includes("dehors");
			return (dehorsEnHiver ? -15 : 0) + envies.filter((m) => la.includes(m)).length + 3 * choses.filter((m) => la.includes(m)).length;
		};
		/** Un lieu va à quelqu'un s'il a la chose demandée, et au moins la moitié du reste. */
		const vaA = (tags, { choses, envies }) => {
			const la = tags.split(" "), dedans = envies.filter((m) => la.includes(m)).length;
			return dedans > 0 && dedans * 2 >= envies.length && (!choses.length || choses.some((m) => la.includes(m)));
		};
		/** Les mieux notées d'abord, sans deux fois le même genre. */
		const lesTrois = (liste, genreDe) => {
			const triee = liste.toSorted((a, b) => b.note - a.note), pris = [];
			for (const x of triee) if (pris.length < 3 && !pris.some((y) => genreDe(y.x) === genreDe(x.x))) pris.push(x);
			return pris;
		};
		const enLieu = ([nom, type, cuisine, ou, prix, , d, pourquoi]) => ({
			nom,
			type,
			cuisine: dire(cuisine),
			ou,
			prix,
			d,
			pourquoi: dire(pourquoi)
		});
		const photoSurPlace = (quoi) => {
			if (!PHOTOS_SUR_PLACE[quoi]) return null;
			const [photo, auteur, licence = "Unsplash", page = "https://unsplash.com/license"] = PHOTOS_SUR_PLACE[quoi];
			return {
				url: photo.startsWith("http") ? photo : `https://images.unsplash.com/photo-${photo}?auto=format&q=70&w=500`,
				auteur,
				licence,
				page
			};
		};
		const AIDE = {
			idees: ({ texte, sauf = [], plus }) => {
				const voulu = comprendre(texte), compris = voulu.envies.length > 0 || voulu.budget > 0;
				if (plus === "original") voulu.envies.push("original");
				const vues = ADRESSES.filter(([nom]) => sauf.includes(nom)).slice(-3), plafond = plus === "moins-cher" && vues.length ? Math.max(...vues.map((x) => x[4])) : Number.POSITIVE_INFINITY;
				const notees = ADRESSES.filter(([nom]) => !sauf.includes(nom)).map((x) => ({
					x,
					note: noter(x[5], voulu) + (voulu.budget && x[4] > voulu.budget ? -20 : 0) + (x[4] >= plafond ? -20 : 0) + (voulu.quartier && x[3] === `Paris ${voulu.quartier}e` ? 3 : 0)
				}));
				return {
					compris,
					idees: lesTrois(notees, (x) => x[2]).map(({ x }) => enLieu(x))
				};
			},
			accord: ({ c }) => {
				const v = conv(c), s = v.salon;
				if (!s) throw "salon_fini";
				const voyage = s.genre === "voyage", souhaits = [...s.souhaits].map(([p, texte]) => [p, comprendre(texte, voyage)]), place = voyage ? 2 : 5;
				const notees = (voyage ? DESTINATIONS : ADRESSES).filter(([nom]) => !s.lieux.some((l) => l.nom === dire(nom))).map((x) => {
					const pour = souhaits.filter(([, w]) => vaA(x[place], w)).map(([p]) => p);
					return {
						x,
						pour,
						note: pour.length * 10 + souhaits.reduce((n, [, w]) => n + noter(x[place], w), 0)
					};
				});
				ecrireMsg(v, null, "auto", null, { q: "accord" });
				for (const { x, pour } of lesTrois(notees, (y) => voyage ? y[0] : y[2])) {
					const { nom, type, cuisine, ou, pourquoi, d } = voyage ? {
						nom: dire(x[0]),
						type: "voyage",
						cuisine: "",
						ou: dire(x[1]),
						pourquoi: dire(x[3]),
						d: ""
					} : enLieu(x);
					const id = neuf();
					s.lieux.push({
						id,
						nom,
						par: "",
						infos: {
							ou,
							adresse: "",
							sorte: type,
							cuisine,
							lien: "",
							mot: pourquoi,
							d,
							pour
						},
						final: true,
						v: new Set()
					});
					ecrireMsg(v, null, "lieu", null, { l: id });
				}
				s.accord = true;
				s.premier ??= Date.now();
				return null;
			},
			voyage: ({ ou, jours, texte }) => {
				const voulu = comprendre(texte, true), partout = SUR_PLACE.at(-1), [, idees, reserver] = SUR_PLACE.find(([motif]) => motif.test(ou.toLowerCase())), sur = idees !== partout[1];
				const pour = (moment) => {
					const classer = (liste) => liste.filter((x) => x[2] === moment).toSorted((a, b) => noter(b[3], voulu) - noter(a[3], voulu));
					return classer(idees).map((x) => [x, sur]).concat(sur ? classer(partout[1]).map((x) => [x, false]) : []);
				};
				const listes = [
					"matin",
					"aprem",
					"soir"
				].map(pour);
				return {
					jours: Array.from({ length: jours }, (_, n) => listes.flatMap((l) => {
						if (!l[n]) return [];
						const [[quoi, detail, moment], precis] = l[n], photo = photoSurPlace(quoi);
						return [{
							texte: dire(quoi),
							detail: dire(detail),
							moment,
							lieu: precis ? ou : "",
							lien: "",
							...photo && { photo }
						}];
					})),
					reserver: reserver.map(dire)
				};
			}
		};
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
			// l'ancienne app garde ses adresses toute seule ; la nouvelle les redemande
			if (window.APP.signe && chemin.includes("/object/sign/")) return reponse(JSON.parse(o.body).paths.map((path) => ({
				path,
				signedURL: IMAGES[path]
			})));
			if (chemin.includes("/functions/")) {
				const demande = JSON.parse(o.body || "{}"), repondre = AIDE[demande.mode];
				if (!repondre) return reponse({ actif: false });
				// le temps que la vraie aide mettrait, à peu près
				await new Promise((r) => setTimeout(r, 1200));
				try {
					return reponse(repondre(demande));
				} catch (e) {
					if (typeof e !== "string") console.error(demande.mode, e);
					return reponse({ message: typeof e === "string" ? e : "introuvable" }, 400);
				}
			}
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
