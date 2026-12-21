// ============================================
// TRANSLATIONS
// Edit the text here to change what appears on the site.
// ============================================
const translations = {
  nav_resources: { fr: "Ressources", en: "Resources" },
  nav_bulletin: { fr: "Bulletin", en: "Bulletin" },
  nav_culture: { fr: "Culture", en: "Culture" },
  nav_about: { fr: "À propos", en: "About" },
  nav_contact: { fr: "Contact", en: "Contact" },

  hero_eyebrow: { fr: "Cours de français depuis Kampala", en: "French lessons from Kampala" },
  hero_title_1: { fr: "Bienvenue dans mon", en: "Welcome to my" },
  hero_title_2: { fr: "carnet", en: "notebook" },
  hero_title_3: { fr: "de classe", en: "of lessons" },
  hero_sub: {
    fr: "Des ressources pour apprendre le français et un carnet de voyage consacré à la culture ougandaise, avec des photos, des histoires et bientôt des vidéos.",
    en: "Resources for learning French and a travel notebook about Ugandan culture, with photos, stories, and soon videos."
  },
  hero_cta_resources: { fr: "Voir les ressources", en: "See the resources" },
  hero_cta_culture: { fr: "Découvrir la culture", en: "Explore the culture" },

  res_eyebrow: { fr: "Juste passionné", en: "Just passionate" },
  res_title: { fr: "Ressources de français", en: "French resources" },
  res_lede: {
    fr: "Pour apprendre et partager le français, simplement et sans se prendre trop au sérieux.",
    en: "A place to learn and share French, simply and without taking ourselves too seriously."
  },

  track1_title: { fr: "Fondations", en: "Foundation" },
  track1_desc: { fr: "Sons, salutations, présentations, questions simples et stratégies pour communiquer.", en: "Sounds, greetings, introductions, simple questions, and communication repair." },
  track1_progress: { fr: "5 / 5 leçons disponibles", en: "5 / 5 lessons available" },

  track2_title: { fr: "Passage A1 → A2", en: "A1 → A2 Transition" },
  track2_desc: { fr: "Les bases du niveau A1 : articles, être/avoir, présent, nombres, dates, heure, verbes réguliers et situations quotidiennes.", en: "A1 foundations: articles, être/avoir, present tense, numbers, dates, time, regular verbs, and everyday situations." },
  track2_progress: { fr: "8 / 8 leçons disponibles", en: "8 / 8 lessons available" },

  track3_title: { fr: "Communication A2", en: "A2 Communication" },
  track3_desc: { fr: "Négations, pronoms, routines, questions développées, comparaisons et réponses naturelles.", en: "Negatives, pronouns, routines, developed questions, comparisons, and natural responses." },
  track3_progress: { fr: "10 leçons disponibles", en: "10 lessons available" },

  track4_title: { fr: "Passage A2 → B1", en: "A2 → B1 Bridge" },
  track4_desc: { fr: "Le passé composé (avoir & être) — imparfait, futur, conditionnel à venir.", en: "The passé composé (avoir & être) — imperfect, future, conditional coming next." },
  track4_progress: { fr: "11 leçons disponibles", en: "11 lessons available" },

  track5_title: { fr: "Communiquer et argumenter", en: "Communicate and argue" },
  track5_desc: { fr: "Aéroport, hôtel, restaurant, achats, santé, petites conversations.", en: "Airport, hotel, restaurant, shopping, health, small talk." },

  track5_title: { fr: "Communiquer et argumenter", en: "Communicate and argue" },
  track5_desc: { fr: "Opinions, récits, comparaisons, solutions et discussions du quotidien.", en: "Opinions, stories, comparisons, solutions, and everyday discussions." },
  track5_progress: { fr: "6 leçons disponibles", en: "6 lessons available" },

  track6_title: { fr: "Français autonome", en: "Independent French" },
  track6_desc: { fr: "Argumenter, reformuler, nuancer et analyser des idées complexes.", en: "Argue, reformulate, qualify, and analyse complex ideas." },
  track6_progress: { fr: "6 histoires disponibles", en: "6 stories available" },


  track7_title: { fr: "Histoires vivantes", en: "Living Stories" },
  track7_desc: { fr: "Des récits pour imaginer, ressentir et répondre en français.", en: "Stories for imagining, experiencing, and responding in French." },
  track7_progress: { fr: "6 histoires disponibles", en: "6 stories available" },
  track8_title: { fr: "Lire, comprendre, raconter", en: "Read, understand, retell" },
  track8_desc: { fr: "Lire des récits et en discuter avec précision.", en: "Read stories and discuss them precisely." },
  track8_progress: { fr: "6 récits disponibles", en: "6 stories available" },
  t2_8_title: { fr: "Prix, achats et quantités", en: "Prices, shopping, and quantities" },
  t2_8_obj: { fr: "demander un prix, indiquer une quantité et faire un achat simple.", en: "ask a price, state a quantity, and make a simple purchase." },
  t2_8_hook: { fr: "Au marché, dans un café ou dans un magasin, les nombres deviennent une vraie conversation.", en: "At a market, café, or shop, numbers become a real conversation." },
  t2_8_expl: { fr: "Pour demander le prix, dites Combien coûte… ? ou C’est combien ? Après une quantité, utilisez souvent de : un kilo de mangues, deux bouteilles d’eau, beaucoup de temps. Avec une quantité approximative, dites un peu de, assez de ou trop de.", en: "To ask a price, say Combien coûte… ? or C’est combien ? After a quantity, French often uses de: un kilo de mangues, deux bouteilles d’eau, beaucoup de temps. For an approximate quantity, use un peu de, assez de, or trop de." },
  t2_8_ex1: { fr: "Combien coûte ce livre ? Il coûte vingt mille shillings.", en: "How much does this book cost? It costs twenty thousand shillings." },
  t2_8_ex2: { fr: "Je voudrais un kilo de tomates et deux bouteilles d’eau.", en: "I would like a kilo of tomatoes and two bottles of water." },
  t2_8_ex3: { fr: "Il y a beaucoup de monde au marché.", en: "There are a lot of people at the market." },
  t2_8_ex4: { fr: "Je n’ai pas assez de monnaie.", en: "I do not have enough change." },
  t2_8_exercise: { fr: "Choisissez : un kilo de / beaucoup de / deux. Puis complétez un mini-ticket avec une quantité et un prix.", en: "Choose: un kilo de / beaucoup de / deux. Then complete a short receipt with a quantity and a price." },
  t2_8_tryit: { fr: "Imaginez un achat au marché. Demandez deux prix, commandez deux produits et dites combien vous avez à payer.", en: "Imagine a market purchase. Ask for two prices, order two products, and say how much you have to pay." },
  track_link: { fr: "Ouvrir le track →", en: "Open track →" },
  track_soon: { fr: "Bientôt disponible", en: "Coming soon" },

  culture_eyebrow: { fr: "Le carnet culturel", en: "The culture notebook" },
  culture_title: { fr: "Culture ougandaise", en: "Ugandan culture" },
  culture_lede: {
    fr: "J'adore ce pays et j'ai décidé de le crier sur les toits. Enfin, sur ce site. Choisissez une carte pour ouvrir une porte sur l'Ouganda.",
    en: "I love this country and wanted to share it here. Choose a card to open a door into Uganda."
  },
  cat_culture_name: { fr: "Culture", en: "Culture" },
  cat_voyages_name: { fr: "Voyages", en: "Travel" },
  cat_tradition_name: { fr: "Tradition", en: "Tradition" },
  cat_celebration_name: { fr: "Célébration", en: "Celebration" },
  cat_biographie_name: { fr: "Biographie", en: "Biography" },
  cat_coutumes_name: { fr: "Coutumes", en: "Customs" },
  cat_arts_name: { fr: "Les Arts", en: "The Arts" },
  cat_histoire_name: { fr: "Histoire", en: "History" },
  cat_geographie_name: { fr: "Géographie", en: "Geography" },
  cat_gastronomie_name: { fr: "Gastronomie", en: "Food" },
  culture_ph_photo: { fr: "Ajoutez une photo ici", en: "Add a photo here" },
  culture_ph_video: { fr: "Ajoutez une vidéo ici", en: "Add a video here" },
  culture_cap1: { fr: "Un marché local", en: "A local market" },
  culture_cap2: { fr: "Danse traditionnelle", en: "Traditional dance" },
  culture_cap3: { fr: "Un festival près de Kampala", en: "A festival near Kampala" },
  culture_cap4: { fr: "Paysage du Nil", en: "A view of the Nile" },
  culture_cap5: { fr: "Un plat traditionnel", en: "A traditional dish" },
  culture_cap6: { fr: "Artisanat local", en: "Local craftwork" },

  culture_detail1: { fr: "[Texte à venir] Un mot ou deux sur ce marché — ce qu'on y trouve, l'ambiance, pourquoi cette photo compte pour vous.", en: "[Text coming soon] A word or two about this market — what's sold there, the atmosphere, why this photo matters to you." },
  culture_detail2: { fr: "[Texte à venir] D'où vient cette danse, à quelle occasion elle se pratique.", en: "[Text coming soon] Where this dance comes from, and the occasions it's performed for." },
  culture_detail3: { fr: "[Texte à venir] Le nom du festival, quand il a lieu, ce qui le rend spécial.", en: "[Text coming soon] The festival's name, when it happens, what makes it special." },
  culture_detail4: { fr: "[Texte à venir] Où se trouve ce point de vue sur le Nil, et pourquoi il vaut le détour.", en: "[Text coming soon] Where this view of the Nile is, and why it's worth the trip." },
  culture_detail5: { fr: "[Texte à venir] Le nom du plat, ses ingrédients, quand on le mange.", en: "[Text coming soon] The dish's name, its ingredients, when it's eaten." },
  culture_detail6: { fr: "[Texte à venir] L'artisan ou la région derrière cet objet, sa signification.", en: "[Text coming soon] The craftsperson or region behind this piece, and what it means." },

  // ================= TRACK 5 =================
  t5_hero_eyebrow: { fr: "Track 5 · 6 leçons", en: "Track 5 · 6 lessons" },
  t5_hero_title: { fr: "Real-Life Situations", en: "Real-Life Situations" },
  t5_hero_desc: {
    fr: "Suivez Kato, qui part étudier en France : l'aéroport, la sécurité, l'avion, le taxi, le restaurant, le médecin. Le vocabulaire pratique du quotidien, en situation.",
    en: "Follow Kato as he leaves to study in France: the airport, security, the plane, a taxi, a restaurant, the doctor. Everyday practical vocabulary, in context."
  },
  lbl_vocab: { fr: "Vocabulaire", en: "Vocabulary" },

  t5_1_title: { fr: "Kato à l'aéroport d'Entebbe", en: "Kato at Entebbe Airport" },
  t5_1_obj: { fr: "apprendre le vocabulaire de l'enregistrement à l'aéroport.", en: "learn the vocabulary for checking in at the airport." },
  t5_1_hook: { fr: "Le grand jour est arrivé : Kato part étudier en France.", en: "The big day has arrived: Kato is leaving to study in France." },
  t5_1_q1: { fr: "Où va Kato ?", en: "Where is Kato going?" },
  t5_1_q2: { fr: "Pourquoi voyage-t-il ?", en: "Why is he traveling?" },
  t5_1_q3: { fr: "Qu'est-ce que l'agent demande en premier ?", en: "What does the agent ask for first?" },
  t5_1_q4: { fr: "De quelle porte part le vol de Kato ?", en: "Which gate does Kato's flight leave from?" },
  t5_1_q5: { fr: "À quelle heure commence l'embarquement ?", en: "What time does boarding begin?" },
  t5_1_a1: { fr: "Kato va à Paris.", en: "Kato is going to Paris." },
  t5_1_a2: { fr: "Il a une bourse pour étudier le français.", en: "He has a scholarship to study French." },
  t5_1_a3: { fr: "L'agent demande son passeport.", en: "The agent asks for his passport." },
  t5_1_a4: { fr: "Le vol part de la porte 4.", en: "The flight leaves from gate 4." },
  t5_1_a5: { fr: "L'embarquement commence à seize heures.", en: "Boarding begins at 4pm." },
  t5_1_tryit: { fr: "Imaginez que vous êtes à l'aéroport. Écrivez 3 phrases pour dire où vous allez et pourquoi.", en: "Imagine you're at the airport. Write 3 sentences saying where you're going and why." },

  t5_2_title: { fr: "Le contrôle de sécurité", en: "The Security Check" },
  t5_2_obj: { fr: "apprendre le vocabulaire du contrôle de sécurité à l'aéroport.", en: "learn the vocabulary for airport security." },
  t5_2_hook: { fr: "Sac, ceinture, portique — chacun a son mot en français.", en: "Bag, belt, security gate — each has its own word in French." },
  t5_2_q1: { fr: "Qu'est-ce que Kato doit poser sur le tapis ?", en: "What does Kato have to put on the belt?" },
  t5_2_q2: { fr: "Que doit-il enlever ?", en: "What does he have to take off?" },
  t5_2_q3: { fr: "Est-ce que le portique sonne ?", en: "Does the security gate beep?" },
  t5_2_q4: { fr: "Où va Kato après le contrôle ?", en: "Where does Kato go after the check?" },
  t5_2_a1: { fr: "Son sac à dos.", en: "His backpack." },
  t5_2_a2: { fr: "Sa ceinture.", en: "His belt." },
  t5_2_a3: { fr: "Non, rien ne sonne.", en: "No, nothing beeps." },
  t5_2_a4: { fr: "Il va vers la porte d'embarquement.", en: "He heads toward the boarding gate." },
  t5_2_tryit: { fr: "Listez 3 objets qu'on doit souvent enlever ou sortir de son sac au contrôle de sécurité.", en: "List 3 items you often have to remove or take out of your bag at security." },

  t5_3_title: { fr: "Le repas dans l'avion", en: "Food on the Plane" },
  t5_3_obj: { fr: "apprendre à commander un repas et une boisson dans l'avion.", en: "learn to order a meal and a drink on a plane." },
  t5_3_hook: { fr: "Poulet ou poisson ? Le premier vrai choix du voyage de Kato.", en: "Chicken or fish? Kato's first real choice of the trip." },
  t5_3_q1: { fr: "Qu'est-ce que Kato choisit à manger ?", en: "What does Kato choose to eat?" },
  t5_3_q2: { fr: "Qu'est-ce qu'il boit ?", en: "What does he drink?" },
  t5_3_q3: { fr: "Que regarde-t-il par le hublot ?", en: "What does he look at through the window?" },
  t5_3_a1: { fr: "Il choisit le poulet.", en: "He chooses the chicken." },
  t5_3_a2: { fr: "Il boit de l'eau.", en: "He drinks water." },
  t5_3_a3: { fr: "Il regarde les nuages.", en: "He looks at the clouds." },
  t5_3_tryit: { fr: "Écrivez ce que vous aimeriez commander si on vous proposait un repas dans l'avion.", en: "Write what you'd like to order if offered a meal on a plane." },

  t5_4_title: { fr: "Un taxi à Paris", en: "A Taxi in Paris" },
  t5_4_obj: { fr: "apprendre à donner une destination et discuter en taxi.", en: "learn to give a destination and chat in a taxi." },
  t5_4_hook: { fr: "Premier trajet en France, et déjà la tour Eiffel à l'horizon.", en: "First ride in France, and already the Eiffel Tower on the horizon." },
  t5_4_q1: { fr: "Où Kato demande-t-il d'aller ?", en: "Where does Kato ask to go?" },
  t5_4_q2: { fr: "Qu'est-ce qu'il voit pendant le trajet ?", en: "What does he see during the ride?" },
  t5_4_q3: { fr: "Que pense-t-il de la tour Eiffel ?", en: "What does he think of the Eiffel Tower?" },
  t5_4_a1: { fr: "Il demande à aller à la Cité universitaire.", en: "He asks to go to the Cité universitaire." },
  t5_4_a2: { fr: "Il voit la tour Eiffel.", en: "He sees the Eiffel Tower." },
  t5_4_a3: { fr: "Il pense qu'elle est encore plus belle qu'en photo.", en: "He thinks it's even more beautiful than in photos." },
  t5_4_tryit: { fr: "Décrivez un monument que vous rêvez de voir en vrai un jour.", en: "Describe a landmark you dream of seeing in person one day." },

  t5_5_title: { fr: "Au restaurant", en: "At the Restaurant" },
  t5_5_obj: { fr: "apprendre à commander un plat et une boisson au restaurant.", en: "learn to order food and a drink at a restaurant." },
  t5_5_hook: { fr: "Premier dîner entre amis en France — une crêpe et de nouveaux souvenirs.", en: "First dinner with friends in France — a crepe and new memories." },
  t5_5_q1: { fr: "Où Kato dîne-t-il ?", en: "Where does Kato have dinner?" },
  t5_5_q2: { fr: "Qu'est-ce qu'il commande à manger ?", en: "What does he order to eat?" },
  t5_5_q3: { fr: "Qu'est-ce qu'il boit ?", en: "What does he drink?" },
  t5_5_a1: { fr: "Il dîne dans une crêperie.", en: "He has dinner at a creperie." },
  t5_5_a2: { fr: "Il commande une crêpe au fromage.", en: "He orders a cheese crepe." },
  t5_5_a3: { fr: "Il boit un jus de pomme.", en: "He drinks apple juice." },
  t5_5_tryit: { fr: "Commandez votre repas idéal en français, en 2-3 phrases.", en: "Order your ideal meal in French, in 2-3 sentences." },

  t5_6_title: { fr: "Chez le médecin", en: "At the Doctor's" },
  t5_6_obj: { fr: "apprendre à décrire un symptôme et comprendre un conseil médical simple.", en: "learn to describe a symptom and understand simple medical advice." },
  t5_6_hook: { fr: "Un mal de gorge loin de chez soi — l'occasion d'apprendre un vocabulaire utile.", en: "A sore throat far from home — a chance to learn some useful vocabulary." },
  t5_6_q1: { fr: "Qu'est-ce que Kato a comme symptômes ?", en: "What symptoms does Kato have?" },
  t5_6_q2: { fr: "Que lui conseille le médecin ?", en: "What does the doctor recommend?" },
  t5_6_q3: { fr: "Comment se sent Kato à la fin ?", en: "How does Kato feel at the end?" },
  t5_6_a1: { fr: "Il a mal à la gorge et un peu de fièvre.", en: "He has a sore throat and a bit of a fever." },
  t5_6_a2: { fr: "De se reposer et de boire beaucoup d'eau.", en: "To rest and drink plenty of water." },
  t5_6_a3: { fr: "Il se sent rassuré.", en: "He feels reassured." },
  t5_6_tryit: { fr: "Décrivez un symptôme (mal à la tête, mal au ventre...) et ce que le médecin pourrait vous conseiller.", en: "Describe a symptom (headache, stomachache...) and what a doctor might advise." },

  // ================= TRACK 6 =================
  t6_hero_eyebrow: { fr: "Track 6 · 1 histoire (d'autres à venir)", en: "Track 6 · 1 story (more coming)" },
  t6_hero_title: { fr: "Reading for Confidence", en: "Reading for Confidence" },
  t6_hero_desc: {
    fr: "De petites histoires originales, écrites pour ce carnet, pour prendre plaisir à lire en français — avec du vocabulaire et des questions après chaque récit.",
    en: "Short original stories, written for this notebook, to enjoy reading in French — with vocabulary and questions after each one."
  },

  t6_1_title: { fr: "Le marché de Nakasero", en: "Nakasero Market" },
  t6_1_obj: { fr: "lire une première petite histoire en français simple, et répondre à des questions de compréhension.", en: "read a first short story in simple French, and answer comprehension questions." },
  t6_1_hook: { fr: "Une matinée au marché à Kampala, une rencontre inattendue, et une bonne excuse de pratiquer son français.", en: "A morning at the market in Kampala, an unexpected encounter, and a good excuse to practice French." },
  t6_1_story: {
    fr: "Kato habite à Kampala. Il a vingt ans et il étudie le français à l'université. Le samedi matin, il aime aller au marché de Nakasero avec sa mère.\n\nLe marché est très animé. Il y a des fruits, des légumes, des épices et des tissus colorés. Les vendeurs crient les prix et les clients marchandent.\n\nCe matin, Kato voit une touriste. Elle regarde une pile de mangues, mais elle ne parle pas anglais. Elle parle français.\n\n« Bonjour, dit Kato. Vous cherchez quelque chose ? »\n\nLa touriste sourit, surprise. « Oh, vous parlez français ! Je m'appelle Camille. Je ne comprends pas le prix des mangues. »\n\nKato demande au vendeur. « Trois mille shillings pour un kilo », dit-il à Camille.\n\n« Merci beaucoup ! C'est gentil. Vous parlez très bien français.\n\n— J'apprends depuis un an, répond Kato. Je veux voyager en France un jour.\n\n— Alors continuez ! Le français vous ouvre déjà des portes ici, à Kampala. »\n\nCamille achète des mangues et un petit sac d'épices. Avant de partir, elle donne son adresse mail à Kato.\n\n« Écrivez-moi en français ! Ça vous aidera à pratiquer. »\n\nKato sourit. C'est une belle matinée au marché.",
    en: "Kato lives in Kampala. He's twenty years old and studies French at university. On Saturday mornings, he likes going to Nakasero Market with his mother.\n\nThe market is very lively. There's fruit, vegetables, spices, and colorful fabrics. Vendors call out prices and customers haggle.\n\nThis morning, Kato notices a tourist. She's looking at a pile of mangoes, but she doesn't speak English. She speaks French.\n\n\"Hello,\" says Kato. \"Are you looking for something?\"\n\nThe tourist smiles, surprised. \"Oh, you speak French! My name's Camille. I don't understand the price of the mangoes.\"\n\nKato asks the vendor. \"Three thousand shillings a kilo,\" he tells Camille.\n\n\"Thank you so much! That's kind of you. You speak French very well.\n\n— I've been learning for a year, Kato answers. I want to travel to France one day.\n\n— Then keep going! French is already opening doors for you right here in Kampala.\"\n\nCamille buys mangoes and a small bag of spices. Before leaving, she gives Kato her email address.\n\n\"Write to me in French! It'll help you practice.\"\n\nKato smiles. It's a beautiful morning at the market."
  },
  t6_1_vocab_title: { fr: "Vocabulaire", en: "Vocabulary" },
  t6_1_v1: { fr: "animé(e) — vivant, plein de monde", en: "animé(e) — lively, bustling" },
  t6_1_v2: { fr: "épices (f.) — utilisées pour donner du goût aux plats", en: "épices (f.) — spices" },
  t6_1_v3: { fr: "marchander — discuter le prix pour le faire baisser", en: "marchander — to haggle, to bargain" },
  t6_1_v4: { fr: "une pile de — un tas, un groupe empilé", en: "une pile de — a pile of" },
  t6_1_v5: { fr: "surprise(e) — étonné(e)", en: "surprise(e) — surprised" },
  t6_1_q_title: { fr: "Questions de compréhension", en: "Comprehension Questions" },
  t6_1_q1: { fr: "Où habite Kato ?", en: "Where does Kato live?" },
  t6_1_q2: { fr: "Qu'est-ce que Kato fait le samedi matin ?", en: "What does Kato do on Saturday mornings?" },
  t6_1_q3: { fr: "Qui rencontre-t-il au marché ?", en: "Who does he meet at the market?" },
  t6_1_q4: { fr: "Quel est le problème de Camille ?", en: "What is Camille's problem?" },
  t6_1_q5: { fr: "Combien coûte un kilo de mangues ?", en: "How much does a kilo of mangoes cost?" },
  t6_1_q6: { fr: "Pourquoi Kato apprend-il le français ?", en: "Why is Kato learning French?" },
  t6_1_q7: { fr: "Qu'est-ce que Camille demande à Kato de faire ?", en: "What does Camille ask Kato to do?" },
  t6_1_answers_title: { fr: "Voir les réponses", en: "See the answers" },
  t6_1_a1: { fr: "Kato habite à Kampala.", en: "Kato lives in Kampala." },
  t6_1_a2: { fr: "Il va au marché de Nakasero avec sa mère.", en: "He goes to Nakasero Market with his mother." },
  t6_1_a3: { fr: "Il rencontre une touriste française, Camille.", en: "He meets a French tourist, Camille." },
  t6_1_a4: { fr: "Elle ne comprend pas le prix des mangues.", en: "She doesn't understand the price of the mangoes." },
  t6_1_a5: { fr: "Trois mille shillings.", en: "Three thousand shillings." },
  t6_1_a6: { fr: "Parce qu'il veut voyager en France un jour.", en: "Because he wants to travel to France one day." },
  t6_1_a7: { fr: "De lui écrire en français pour pratiquer.", en: "To write to her in French to practice." },
  t6_1_tryit: { fr: "Relisez l'histoire une deuxième fois, puis écrivez 2-3 phrases sur ce que vous feriez à la place de Kato.", en: "Read the story a second time, then write 2-3 sentences on what you would do in Kato's place." },

  // 6.2 — Kato se fait un ami
  t6_2_title: { fr: "Tendo se fait un ami", en: "Tendo Makes a Friend" },
  t6_2_obj: { fr: "lire une histoire sur une nouvelle amitié, et pratiquer le vocabulaire des loisirs.", en: "read a story about a new friendship, and practice leisure vocabulary." },
  t6_2_hook: { fr: "Un ballon perdu, un après-midi au parc, et le début d'une amitié.", en: "A stray ball, an afternoon at the park, and the start of a friendship." },
  t6_2_story: {
    fr: "Tendo est arrivé en France il y a une semaine. Il ne connaît personne dans son nouveau quartier. Un après-midi, il va au parc pour lire un peu.\n\nUn garçon joue seul avec un ballon de football près du banc de Tendo. Le ballon roule jusqu'aux pieds de Tendo.\n\n« Excuse-moi, tu peux me le renvoyer ? » demande le garçon.\n\nTendo lui renvoie le ballon en souriant. « Tu veux jouer un peu ? » propose le garçon.\n\n« Je ne suis pas très fort au foot, mais d'accord ! » répond Tendo en riant.\n\nIls jouent pendant une heure. Le garçon s'appelle Léo. Il pose beaucoup de questions à Tendo sur l'Ouganda : les animaux, la nourriture, la musique.\n\n« Tu dois me montrer des photos un jour ! » dit Léo.\n\n« Avec plaisir », répond Tendo. « Et toi, tu me montreras Paris ? »\n\nLéo sourit. « Marché conclu. »\n\nCe soir-là, Tendo rentre chez lui heureux. Il vient de se faire son premier ami en France.",
    en: "Tendo arrived in France a week ago. He doesn't know anyone in his new neighborhood. One afternoon, he goes to the park to read a little.\n\nA boy is playing alone with a soccer ball near Tendo's bench. The ball rolls up to Tendo's feet.\n\n\"Excuse me, could you throw it back?\" the boy asks.\n\nTendo throws the ball back, smiling. \"Want to play a bit?\" the boy suggests.\n\n\"I'm not very good at soccer, but okay!\" Tendo replies, laughing.\n\nThey play for an hour. The boy's name is Léo. He asks Tendo lots of questions about Uganda: the animals, the food, the music.\n\n\"You have to show me photos sometime!\" says Léo.\n\n\"Gladly,\" Tendo replies. \"And you'll show me Paris?\"\n\nLéo smiles. \"Deal.\"\n\nThat evening, Tendo goes home happy. He's just made his first friend in France."
  },
  t6_2_v1: { fr: "seul — sans personne d'autre", en: "seul — alone" },
  t6_2_v2: { fr: "roule — se déplace en tournant", en: "roule — rolls" },
  t6_2_v3: { fr: "renvoyer — jeter en retour", en: "renvoyer — to throw back" },
  t6_2_v4: { fr: "fort (à un jeu) — doué, bon", en: "fort (at a game) — good, skilled" },
  t6_2_v5: { fr: "marché conclu — c'est d'accord !", en: "marché conclu — it's a deal!" },
  t6_2_q1: { fr: "Où Tendo rencontre-t-il Léo ?", en: "Where does Tendo meet Léo?" },
  t6_2_q2: { fr: "Comment le ballon arrive-t-il près de Tendo ?", en: "How does the ball end up near Tendo?" },
  t6_2_q3: { fr: "De quoi parlent-ils en jouant ?", en: "What do they talk about while playing?" },
  t6_2_q4: { fr: "Que propose Léo à la fin ?", en: "What does Léo suggest at the end?" },
  t6_2_a1: { fr: "Il le rencontre au parc.", en: "He meets him at the park." },
  t6_2_a2: { fr: "Le ballon roule jusqu'à ses pieds.", en: "The ball rolls up to his feet." },
  t6_2_a3: { fr: "Ils parlent de l'Ouganda : les animaux, la nourriture, la musique.", en: "They talk about Uganda: the animals, the food, the music." },
  t6_2_a4: { fr: "Léo propose de montrer Paris à Tendo.", en: "Léo suggests showing Tendo Paris." },
  t6_2_tryit: { fr: "Racontez comment vous avez rencontré un(e) de vos ami(e)s.", en: "Tell the story of how you met one of your friends." },

  // 6.3 — Une visite au zoo
  t6_3_title: { fr: "Une visite au zoo", en: "A Zoo Visit" },
  t6_3_obj: { fr: "lire une histoire sur une visite au centre de la faune, et apprendre le nom de plusieurs animaux.", en: "read a story about a wildlife center visit, and learn the names of several animals." },
  t6_3_hook: { fr: "Avant de partir, Kato passe une dernière journée spéciale avec sa petite sœur.", en: "Before leaving, Kato spends one last special day with his little sister." },
  t6_3_story: {
    fr: "Avant de partir pour la France, Kato rend visite au Centre d'Éducation à la Faune de l'Ouganda, à Entebbe, avec sa petite sœur, Naka.\n\nNaka a six ans et c'est sa première visite. Elle est très excitée.\n\n« Regarde les girafes ! » crie-t-elle en pointant du doigt. « Elles sont tellement grandes ! »\n\nIls continuent la visite et voient des lions qui dorment au soleil, des chimpanzés qui jouent dans les arbres, et un rhinocéros blanc qui mange tranquillement.\n\n« Kato, regarde là-bas ! » Naka montre un grand oiseau gris, avec une couronne de plumes dorées sur la tête.\n\n« C'est une grue couronnée, dit Kato. C'est l'oiseau national de l'Ouganda. Elle est sur le drapeau ! »\n\nNaka observe l'oiseau, fascinée. « Elle est magnifique. »\n\nÀ la fin de la visite, Naka tient fort la main de Kato. « Merci de m'avoir emmenée. Je n'oublierai jamais ce jour. »\n\nKato sourit. Bientôt, il partira loin de sa sœur, mais aujourd'hui, il profite simplement du moment présent.",
    en: "Before leaving for France, Kato visits the Uganda Wildlife Education Centre in Entebbe with his little sister, Naka.\n\nNaka is six years old and this is her first visit. She's very excited.\n\n\"Look at the giraffes!\" she shouts, pointing. \"They're so tall!\"\n\nThey continue the visit and see lions sleeping in the sun, chimpanzees playing in the trees, and a white rhino calmly eating.\n\n\"Kato, look over there!\" Naka points to a large grey bird, with a crown of golden feathers on its head.\n\n\"That's a crowned crane,\" says Kato. \"It's Uganda's national bird. It's on the flag!\"\n\nNaka watches the bird, fascinated. \"It's beautiful.\"\n\nAt the end of the visit, Naka holds Kato's hand tightly. \"Thank you for taking me. I'll never forget this day.\"\n\nKato smiles. Soon he'll be far from his sister, but today, he simply enjoys the present moment."
  },
  t6_3_v1: { fr: "rend visite — va voir quelqu'un", en: "rend visite — visits" },
  t6_3_v2: { fr: "excitée — très contente, impatiente", en: "excitée — excited" },
  t6_3_v3: { fr: "tranquillement — calmement", en: "tranquillement — calmly" },
  t6_3_v4: { fr: "une couronne de plumes — plumage sur la tête", en: "une couronne de plumes — a crown of feathers" },
  t6_3_v5: { fr: "le drapeau — symbole nationale en tissu", en: "le drapeau — the flag" },
  t6_3_v6: { fr: "fascinée — très intéressée, émerveillée", en: "fascinée — fascinated" },
  t6_3_q1: { fr: "Où vont Kato et Naka ?", en: "Where do Kato and Naka go?" },
  t6_3_q2: { fr: "Quel âge a Naka ?", en: "How old is Naka?" },
  t6_3_q3: { fr: "Quels animaux voient-ils ?", en: "What animals do they see?" },
  t6_3_q4: { fr: "Quel est l'oiseau national de l'Ouganda ?", en: "What is Uganda's national bird?" },
  t6_3_q5: { fr: "Pourquoi ce jour est-il spécial pour Kato ?", en: "Why is this day special for Kato?" },
  t6_3_a1: { fr: "Ils vont au Centre d'Éducation à la Faune de l'Ouganda, à Entebbe.", en: "They go to the Uganda Wildlife Education Centre in Entebbe." },
  t6_3_a2: { fr: "Elle a six ans.", en: "She is six years old." },
  t6_3_a3: { fr: "Ils voient des girafes, des lions, des chimpanzés et un rhinocéros blanc.", en: "They see giraffes, lions, chimpanzees, and a white rhino." },
  t6_3_a4: { fr: "C'est la grue couronnée.", en: "It's the crowned crane." },
  t6_3_a5: { fr: "Parce qu'il va bientôt partir loin de sa sœur.", en: "Because he'll soon be leaving, far from his sister." },
  t6_3_tryit: { fr: "Nommez trois animaux que vous aimeriez voir dans un zoo ou une réserve, et dites pourquoi.", en: "Name three animals you'd like to see at a zoo or reserve, and say why." },

  // 6.4 — Le lièvre et l'hyène (original fable)
  t6_4_title: { fr: "Le lièvre et l'hyène", en: "The Hare and the Hyena" },
  t6_4_obj: { fr: "lire une fable originale et en dégager la morale.", en: "read an original fable and identify its moral." },
  t6_4_hook: { fr: "Une fable de la savane, sur ce qui arrive à ceux qui mentent trop souvent.", en: "A fable from the savanna, about what happens to those who lie too often." },
  t6_4_story: {
    fr: "Il était une fois, dans la savane, un lièvre très malin qui aimait raconter des histoires pour impressionner les autres animaux.\n\nUn jour, il dit à l'éléphant : « Sais-tu que si tu cours assez vite, tu peux voler comme un oiseau ? » L'éléphant, curieux, essaya de courir de toutes ses forces... et tomba dans la rivière.\n\nLe lièvre riait de loin, caché dans les hautes herbes.\n\nUn autre jour, il dit à la tortue : « Le lion a peur de toi. Va le voir et rugis fort, il partira en courant ! » La tortue, très fière, alla voir le lion... qui n'eut aucune peur du tout.\n\nLe lièvre trouvait cela très amusant. Mais un jour, une hyène affamée le repéra près d'un buisson.\n\n« Aide-moi ! » cria le lièvre aux autres animaux. « L'hyène va me manger ! »\n\nMais personne ne vint. L'éléphant, encore mouillé, se souvenait de la rivière. La tortue, encore vexée, se souvenait du lion.\n\n« Tu as menti trop souvent, dit l'éléphant au loin. Cette fois, débrouille-toi seul. »\n\nLe lièvre comprit, trop tard, qu'un ami qu'on trompe ne reste pas un ami bien longtemps.",
    en: "Once upon a time, in the savanna, there was a very clever hare who loved telling stories to impress the other animals.\n\nOne day, he told the elephant: \"Did you know that if you run fast enough, you can fly like a bird?\" The elephant, curious, tried running with all his strength... and fell into the river.\n\nThe hare laughed from afar, hidden in the tall grass.\n\nAnother day, he told the tortoise: \"The lion is afraid of you. Go see him and roar loudly, he'll run away!\" The tortoise, very proud, went to see the lion... who wasn't scared at all.\n\nThe hare found this very amusing. But one day, a hungry hyena spotted him near a bush.\n\n\"Help me!\" the hare cried to the other animals. \"The hyena is going to eat me!\"\n\nBut no one came. The elephant, still wet, remembered the river. The tortoise, still annoyed, remembered the lion.\n\n\"You've lied too often,\" the elephant called from a distance. \"This time, figure it out yourself.\"\n\nThe hare understood, too late, that a friend you deceive doesn't stay a friend for long."
  },
  t6_4_v1: { fr: "la savane — grande plaine herbeuse d'Afrique", en: "la savane — the savanna" },
  t6_4_v2: { fr: "malin — rusé, intelligent", en: "malin — clever, sly" },
  t6_4_v3: { fr: "caché — pas visible", en: "caché — hidden" },
  t6_4_v4: { fr: "rugis — crie fort comme un lion", en: "rugis — roar" },
  t6_4_v5: { fr: "affamée — qui a très faim", en: "affamée — starving" },
  t6_4_v6: { fr: "débrouille-toi seul — trouve une solution sans aide", en: "débrouille-toi seul — figure it out yourself" },
  t6_4_q1: { fr: "Quel mensonge le lièvre dit-il à l'éléphant ?", en: "What lie does the hare tell the elephant?" },
  t6_4_q2: { fr: "Que fait la tortue à cause du mensonge du lièvre ?", en: "What does the tortoise do because of the hare's lie?" },
  t6_4_q3: { fr: "Qui menace le lièvre à la fin ?", en: "Who threatens the hare at the end?" },
  t6_4_q4: { fr: "Pourquoi les autres animaux ne l'aident-ils pas ?", en: "Why don't the other animals help him?" },
  t6_4_q5: { fr: "Quelle est la morale de cette histoire ?", en: "What is the moral of this story?" },
  t6_4_a1: { fr: "Il lui dit qu'il peut voler s'il court assez vite.", en: "He tells him he can fly if he runs fast enough." },
  t6_4_a2: { fr: "Elle va voir le lion en pensant qu'il a peur d'elle.", en: "She goes to see the lion thinking he's afraid of her." },
  t6_4_a3: { fr: "Une hyène affamée le menace.", en: "A hungry hyena threatens him." },
  t6_4_a4: { fr: "Parce qu'il a menti trop souvent et ils ne lui font plus confiance.", en: "Because he's lied too often and they no longer trust him." },
  t6_4_a5: { fr: "Un ami qu'on trompe ne reste pas un ami longtemps.", en: "A friend you deceive doesn't stay a friend for long." },
  t6_4_tryit: { fr: "Écrivez une phrase pour résumer la morale de cette histoire avec vos propres mots.", en: "Write a sentence summarizing this story's moral in your own words." },

  // 6.5 — Le premier œuf de Kato
  t6_5_title: { fr: "Le premier œuf de Mukasa", en: "Mukasa's First Egg" },
  t6_5_obj: { fr: "lire une histoire sur une première tentative de cuisine.", en: "read a story about a first attempt at cooking." },
  t6_5_hook: { fr: "Une omelette, un peu de coquille, et une première leçon d'indépendance.", en: "An omelet, a bit of eggshell, and a first lesson in independence." },
  t6_5_story: {
    fr: "Mukasa a quinze ans, et aujourd'hui, il va cuisiner tout seul pour la première fois. Sa mère lui a laissé une recette simple : une omelette.\n\n« C'est facile, se dit-il. Je casse les œufs, j'ajoute du sel, et je mélange. »\n\nIl casse deux œufs dans un bol... et un morceau de coquille tombe dedans aussi.\n\n« Oups », dit-il en essayant de le retirer avec une cuillère.\n\nIl ajoute du sel, un peu de poivre, et bat les œufs. Puis il verse le mélange dans une poêle chaude.\n\nL'omelette grésille. Ça sent bon dans toute la cuisine. Mais quand Mukasa essaie de la retourner... elle se casse en plusieurs morceaux.\n\n« Ce n'est pas très joli, dit-il en regardant son assiette, mais ça sent délicieux. »\n\nIl goûte. C'est vraiment bon !\n\nSa mère entre dans la cuisine et sourit en voyant le désordre. « Ta première omelette. Pas parfaite, mais réussie. »\n\nMukasa est fier. La prochaine fois, il fera moins de dégâts... peut-être.",
    en: "Mukasa is fifteen, and today he's going to cook alone for the first time. His mother left him a simple recipe: an omelet.\n\n\"That's easy,\" he tells himself. \"I break the eggs, add salt, and mix.\"\n\nHe cracks two eggs into a bowl... and a piece of shell falls in too.\n\n\"Oops,\" he says, trying to fish it out with a spoon.\n\nHe adds salt, a bit of pepper, and beats the eggs. Then he pours the mixture into a hot pan.\n\nThe omelet sizzles. It smells good throughout the kitchen. But when Mukasa tries to flip it... it breaks into several pieces.\n\n\"It's not very pretty,\" he says, looking at his plate, \"but it smells delicious.\"\n\nHe tastes it. It's really good!\n\nHis mother comes into the kitchen and smiles at the mess. \"Your first omelet. Not perfect, but a success.\"\n\nMukasa is proud. Next time, he'll make less of a mess... maybe."
  },
  t6_5_v1: { fr: "une recette — instructions pour cuisiner", en: "une recette — a recipe" },
  t6_5_v2: { fr: "casse — brise (un œuf)", en: "casse — breaks/cracks" },
  t6_5_v3: { fr: "une cuillère — ustensile pour manger/remuer", en: "une cuillère — a spoon" },
  t6_5_v4: { fr: "une poêle — pour cuire à la poêle", en: "une poêle — a frying pan" },
  t6_5_v5: { fr: "grésille — fait un petit bruit en cuisant", en: "grésille — sizzles" },
  t6_5_v6: { fr: "le désordre — pas rangé, en bazar", en: "le désordre — the mess" },
  t6_5_q1: { fr: "Que va préparer Mukasa ?", en: "What is Mukasa going to make?" },
  t6_5_q2: { fr: "Quel problème a-t-il en cassant les œufs ?", en: "What problem does he have cracking the eggs?" },
  t6_5_q3: { fr: "Que se passe-t-il quand il retourne l'omelette ?", en: "What happens when he flips the omelet?" },
  t6_5_q4: { fr: "Comment se sent-il à la fin ?", en: "How does he feel at the end?" },
  t6_5_a1: { fr: "Il va préparer une omelette.", en: "He's going to make an omelet." },
  t6_5_a2: { fr: "Un morceau de coquille tombe dans le bol.", en: "A piece of shell falls into the bowl." },
  t6_5_a3: { fr: "Elle se casse en plusieurs morceaux.", en: "It breaks into several pieces." },
  t6_5_a4: { fr: "Il est fier, même si ce n'était pas parfait.", en: "He is proud, even though it wasn't perfect." },
  t6_5_tryit: { fr: "Racontez la première fois que vous avez cuisiné quelque chose tout seul.", en: "Tell the story of the first time you cooked something on your own." },

  // 6.6 — Les fleurs du marché
  t6_6_title: { fr: "Les fleurs du marché", en: "The Market Flowers" },
  t6_6_obj: { fr: "lire une histoire sur les couleurs, chez une fleuriste du marché de Nakasero.", en: "read a story about colors, at a flower seller's stall in Nakasero Market." },
  t6_6_hook: { fr: "Retour au marché du début de ce track — cette fois, pour parler de couleurs.", en: "Back to the market from the start of this track — this time, to talk about colors." },
  t6_6_story: {
    fr: "Près du marché de Nakasero, il y a une petite échoppe de fleurs. Une vieille femme, Nalongo, y vend des fleurs depuis trente ans.\n\nLa petite Naka adore s'arrêter devant l'échoppe en rentrant de l'école.\n\n« Bonjour Nalongo ! » dit-elle. « Quelles sont les couleurs aujourd'hui ? »\n\nNalongo sourit. « Regarde bien. » Elle montre un bouquet de roses rouges, puis des lys blancs, et des tournesols jaunes qui semblent capturer le soleil.\n\n« Et celles-là ? » demande Naka, en montrant de petites fleurs violettes.\n\n« Ce sont des orchidées sauvages, dit Nalongo. Elles poussent dans les collines, près de chez moi. »\n\nNaka touche délicatement les pétales violets. « Elles sont ma couleur préférée. »\n\n« Alors, prends-en une, dit Nalongo en riant. Pour ta collection. »\n\nNaka rentre chez elle, une orchidée violette à la main, le sourire aux lèvres. Chaque jour, le marché lui apprend quelque chose de nouveau.",
    en: "Near Nakasero Market, there's a small flower stall. An old woman, Nalongo, has been selling flowers there for thirty years.\n\nLittle Naka loves stopping by the stall on her way home from school.\n\n\"Hello Nalongo!\" she says. \"What colors do you have today?\"\n\nNalongo smiles. \"Take a look.\" She shows a bunch of red roses, then white lilies, and yellow sunflowers that seem to capture the sun.\n\n\"And those?\" Naka asks, pointing to small purple flowers.\n\n\"Those are wild orchids,\" says Nalongo. \"They grow in the hills, near my home.\"\n\nNaka gently touches the purple petals. \"They're my favorite color.\"\n\n\"Then take one,\" says Nalongo, laughing. \"For your collection.\"\n\nNaka walks home, a purple orchid in hand, smiling. Every day, the market teaches her something new."
  },
  t6_6_v1: { fr: "une échoppe — petit stand de marché", en: "une échoppe — a market stall" },
  t6_6_v2: { fr: "vend — fait du commerce de", en: "vend — sells" },
  t6_6_v3: { fr: "un bouquet — un groupe de fleurs", en: "un bouquet — a bunch of flowers" },
  t6_6_v4: { fr: "poussent — grandissent (pour une plante)", en: "poussent — grow" },
  t6_6_v5: { fr: "les collines — petites montagnes", en: "les collines — the hills" },
  t6_6_v6: { fr: "délicatement — avec douceur", en: "délicatement — gently" },
  t6_6_q1: { fr: "Où se trouve l'échoppe de Nalongo ?", en: "Where is Nalongo's stall located?" },
  t6_6_q2: { fr: "Depuis combien de temps vend-elle des fleurs ?", en: "How long has she been selling flowers?" },
  t6_6_q3: { fr: "Quelles couleurs de fleurs Naka voit-elle ?", en: "What flower colors does Naka see?" },
  t6_6_q4: { fr: "Où poussent les orchidées violettes ?", en: "Where do the purple orchids grow?" },
  t6_6_q5: { fr: "Que fait Nalongo à la fin de l'histoire ?", en: "What does Nalongo do at the end of the story?" },
  t6_6_a1: { fr: "Elle se trouve près du marché de Nakasero.", en: "It's near Nakasero Market." },
  t6_6_a2: { fr: "Depuis trente ans.", en: "For thirty years." },
  t6_6_a3: { fr: "Rouge (roses), blanc (lys), jaune (tournesols), violet (orchidées).", en: "Red (roses), white (lilies), yellow (sunflowers), purple (orchids)." },
  t6_6_a4: { fr: "Elles poussent dans les collines.", en: "They grow in the hills." },
  t6_6_a5: { fr: "Elle offre une orchidée à Naka.", en: "She gives Naka an orchid." },
  t6_6_tryit: { fr: "Quelle est votre fleur ou couleur préférée ? Écrivez une phrase pour l'expliquer.", en: "What's your favorite flower or color? Write a sentence explaining why." },

  // ================= TRACK 3 =================
  t3_hero_eyebrow: { fr: "Track 3 · 10 leçons", en: "Track 3 · 10 lessons" },
  t3_hero_title: { fr: "Real Communication", en: "Real Communication" },
  t3_hero_desc: {
    fr: "Communication A2 : négations, pronoms, questions, routines, verbes clés et réponses naturelles.",
    en: "A2 communication: negatives, pronouns, questions, routines, key verbs, and natural short responses."
  },
  t3_capstone_eyebrow: { fr: "Bilan final", en: "Final review" },
  t3_capstone_title: { fr: "Défi communication A2", en: "A2 Communication Challenge" },
  t3_capstone_intro: { fr: "Mettez les dix leçons en pratique dans une seule conversation réaliste. Faites le défi à l'écrit, puis lisez votre réponse à voix haute.", en: "Put all ten lessons into practice in one realistic conversation. Complete the challenge in writing, then read your response aloud." },
  t3_capstone_step1: { fr: "Vous écrivez à un ami pour organiser un rendez-vous cette semaine. Commencez par une question et précisez le jour ou l'heure.", en: "Write to a friend to arrange a meeting this week. Start with a question and give the day or time." },
  t3_capstone_step2: { fr: "Dites ce que vous pouvez, voulez ou devez faire, puis ajoutez une limite avec ne...que ou une négation plus précise.", en: "Say what you can, want to, or must do, then add a limit with ne...que or a more precise negative." },
  t3_capstone_step3: { fr: "Ajoutez un verbe réfléchi, un pronom objet ou tonique, et un verbe irrégulier au présent.", en: "Add a reflexive verb, an object or stressed pronoun, and an irregular verb in the present." },
  t3_capstone_step4: { fr: "Terminez avec un adverbe de fréquence ou de manière et une réponse courte naturelle.", en: "Finish with an adverb of frequency or manner and a natural short answer." },
  t3_capstone_check_title: { fr: "Avant de continuer, vérifiez que votre message contient :", en: "Before you continue, check that your message includes:" },
  t3_capstone_check1: { fr: "une question claire ;", en: "a clear question;" },
  t3_capstone_check2: { fr: "une négation ou une limite ;", en: "a negative or a limit;" },
  t3_capstone_check3: { fr: "un pronom et un verbe irrégulier ;", en: "a pronoun and an irregular verb;" },
  t3_capstone_check4: { fr: "un détail concret : jour, heure, date, prix ou quantité.", en: "one concrete detail: a day, time, date, price, or quantity." },

  // 3.1 — Negation Beyond "ne...pas"
  t3_1_obj: { fr: "exprimer des nuances de négation au-delà de ne...pas : ne...plus, ne...pas encore, ne...rien, ne...personne.", en: "express shades of negation beyond ne...pas: ne...plus, ne...pas encore, ne...rien, ne...personne." },
  t3_1_hook: { fr: "« Ne...pas » ne suffit pas toujours — parfois on veut dire « plus jamais », « rien du tout » ou « personne ». Le français a une expression pour chaque nuance.", en: "\"Ne...pas\" isn't always enough — sometimes you want to say \"not anymore\", \"nothing at all\", or \"no one\". French has an expression for each shade." },
  t3_1_expl: { fr: "Certains mots affirmatifs ont leur propre négation, qui remplace pas dans le schéma ne + verbe + [mot négatif]. Encore (still) devient ne...plus (no longer). Déjà (already) devient ne...pas encore (not yet). Quelque chose (something) devient ne...rien (nothing). Quelqu'un (someone) devient ne...personne (no one). Rien et personne peuvent aussi être sujets de la phrase — ils se placent alors avant ne.", en: "Some affirmative words have their own negation, which replaces pas in the pattern ne + verb + [negative word]. Encore (still) becomes ne...plus (no longer). Déjà (already) becomes ne...pas encore (not yet). Quelque chose (something) becomes ne...rien (nothing). Quelqu'un (someone) becomes ne...personne (no one). Rien and personne can also be the subject of the sentence — in that case they come before ne." },
  t3_1_ex1: { fr: "Tu vas encore à ce gymnase ? — Non, je ne vais plus à ce gymnase.", en: "Tu vas encore à ce gymnase? — Non, je ne vais plus à ce gymnase. (Do you still go to that gym? — No, I no longer go.)" },
  t3_1_ex2: { fr: "Tu manges déjà le dessert ? — Non, je ne mange pas encore le dessert.", en: "Tu manges déjà le dessert? — Non, je ne mange pas encore le dessert. (Already eating dessert? — No, not yet.)" },
  t3_1_ex3: { fr: "Tu vois quelque chose ? — Non, je ne vois rien.", en: "Tu vois quelque chose? — Non, je ne vois rien. (Do you see anything? — No, I see nothing.)" },
  t3_1_ex4: { fr: "Ils entendent quelqu'un ? — Non, ils n'entendent personne.", en: "Ils entendent quelqu'un? — Non, ils n'entendent personne. (Do they hear someone? — No, they hear no one.)" },
  t3_1_ex5: { fr: "Rien ne m'intéresse. / Personne ne répond. (rien/personne en position de sujet)", en: "Rien ne m'intéresse. / Personne ne répond. (rien/personne as the subject)" },
  t3_1_exercise: { fr: "Répondez à la forme négative avec l'expression qui convient : (1) Tu fais encore tes études ? (2) Tu invites quelqu'un ce soir ? (3) Elle a déjà fini ?", en: "Answer in the negative with the matching expression: (1) Tu fais encore tes études? (2) Tu invites quelqu'un ce soir? (3) Elle a déjà fini?" },
  t3_1_tryit: { fr: "Décrivez une habitude que vous n'avez plus, et une chose que vous n'avez pas encore faite aujourd'hui.", en: "Describe a habit you no longer have, and something you haven't done yet today." },

  // 3.2 — Limiting & Short Negative Answers
  t3_2_obj: { fr: "exprimer une limite avec ne...que, et répondre en un seul mot naturellement.", en: "express a limit with ne...que, and give natural one-word negative answers." },
  t3_2_hook: { fr: "Parfois la réponse la plus naturelle en français tient en un seul mot : « Rien. » « Personne. » « Jamais. » Pas besoin d'une phrase complète.", en: "Sometimes the most natural French answer is a single word: \"Rien.\" \"Personne.\" \"Jamais.\" No full sentence needed." },
  t3_2_expl: { fr: "Ne...que n'est pas une négation mais une limite — son synonyme est seulement : « je n'ai que cinq euros » = j'ai seulement cinq euros. Par ailleurs, jamais, rien, personne et pas encore peuvent servir de réponse courte à l'oral, sans même utiliser ne.", en: "Ne...que isn't a negation but a limit — its synonym is seulement: \"je n'ai que cinq euros\" = I only have five euros. Also, jamais, rien, personne, and pas encore can work as short spoken answers on their own, without even using ne." },
  t3_2_ex1: { fr: "Je n'ai que cinq euros. (= J'ai seulement cinq euros.)", en: "Je n'ai que cinq euros. (= I only have five euros.)" },
  t3_2_ex2: { fr: "Il ne fait que deux sports.", en: "Il ne fait que deux sports. (He only does two sports.)" },
  t3_2_ex3: { fr: "Qui t'appelle souvent ? — Personne.", en: "Qui t'appelle souvent? — Personne. (Who calls you often? — No one.)" },
  t3_2_ex4: { fr: "Tu reçois un salaire ? — Pas encore.", en: "Tu reçois un salaire? — Pas encore. (Do you get paid? — Not yet.)" },
  t3_2_ex5: { fr: "Vous mangez du porc ? — Jamais.", en: "Vous mangez du porc? — Jamais. (Do you eat pork? — Never.)" },
  t3_2_exercise: { fr: "Répondez avec ne...que : « Combien de cours suivez-vous ? » (imaginez un chiffre).", en: "Answer using ne...que: \"Combien de cours suivez-vous?\" (make up a number)." },
  t3_2_tryit: { fr: "Répondez en un seul mot à ces questions imaginaires : « Qui vient ce soir ? », « Tu manges de la viande ? »", en: "Answer these imaginary questions in a single word: \"Qui vient ce soir?\", \"Tu manges de la viande?\"" },

  // 3.3 — Stressed (Tonic) Pronouns
  t3_3_obj: { fr: "utiliser les pronoms toniques (moi, toi, lui, elle, nous, vous, eux, elles) pour insister, après une préposition, ou pour la possession.", en: "use stressed pronouns (moi, toi, lui, elle, nous, vous, eux, elles) for emphasis, after a preposition, or for possession." },
  t3_3_hook: { fr: "« C'est moi qui gagne ! » — ce petit mot « moi » fait toute la différence entre une phrase neutre et une phrase pleine de caractère.", en: "\"C'est moi qui gagne!\" — that little word \"moi\" is the difference between a flat sentence and one full of character." },
  t3_3_expl: { fr: "Les pronoms toniques (moi, toi, lui, elle, nous, vous, eux, elles) s'utilisent après une préposition (avec moi, chez lui), pour insister sur le sujet (Lui, il adore cuisiner), après c'est/ce sont (C'est moi !), et avec être à pour indiquer la possession (Cette voiture est à elle).", en: "Stressed pronouns (moi, toi, lui, elle, nous, vous, eux, elles) are used after a preposition (avec moi, chez lui), to emphasize the subject (Lui, il adore cuisiner), after c'est/ce sont (C'est moi!), and with être à to show possession (Cette voiture est à elle)." },
  t3_3_ex1: { fr: "Qui veut venir avec nous ? (après une préposition)", en: "Qui veut venir avec nous? (after a preposition — Who wants to come with us?)" },
  t3_3_ex2: { fr: "Lui, il adore cuisiner ; elle, elle préfère le bricolage. (insistance)", en: "Lui, il adore cuisiner; elle, elle préfère le bricolage. (emphasis — He loves cooking; she prefers DIY.)" },
  t3_3_ex3: { fr: "C'est vous, Roger ? — Oui, c'est nous. (après c'est/ce sont)", en: "C'est vous, Roger? — Oui, c'est nous. (after c'est/ce sont — Is that you, Roger? — Yes, it's us.)" },
  t3_3_ex4: { fr: "Cette voiture est à moi. Ces skis sont à eux. (possession avec être à)", en: "Cette voiture est à moi. Ces skis sont à eux. (possession with être à — This car is mine. Those skis are theirs.)" },
  t3_3_ex5: { fr: "Valérie et moi, nous allons gagner ! (sujet composé)", en: "Valérie et moi, nous allons gagner! (compound subject — Valérie and I, we're going to win!)" },
  t3_3_exercise: { fr: "Remplacez les mots soulignés par un pronom tonique : (1) Ce livre est à Marc. (2) Nous partons avec Julie et Paul. (3) C'est Sophie et Alex qui arrivent.", en: "Replace the underlined words with a stressed pronoun: (1) Ce livre est à Marc. (2) Nous partons avec Julie et Paul. (3) C'est Sophie et Alex qui arrivent." },
  t3_3_tryit: { fr: "Écrivez une phrase où vous insistez sur vous-même avec « Moi, je... », et une autre indiquant que quelque chose vous appartient avec « C'est à moi. »", en: "Write a sentence emphasizing yourself with \"Moi, je...\", and another showing something belongs to you with \"C'est à moi.\"" },

  // 3.4 — Reflexive Verbs: Talking About Your Day
  t3_4_obj: { fr: "comprendre ce qu'est un verbe pronominal, et conjuguer les verbes réfléchis du quotidien au présent.", en: "understand what a pronominal verb is, and conjugate everyday reflexive verbs in the present tense." },
  t3_4_hook: { fr: "En français, on ne dit pas « je réveille » mais « je me réveille » — comme si on se réveillait soi-même. C'est le principe des verbes pronominaux (réfléchis).", en: "In French, you don't say \"je réveille\" but \"je me réveille\" — as if you're waking yourself up. That's the idea behind pronominal (reflexive) verbs." },
  t3_4_expl: { fr: "Un verbe pronominal est toujours accompagné d'un pronom réfléchi (me, te, se, nous, vous, se), qui renvoie à la même personne que le sujet — comme les pronoms anglais en -self. Ce pronom se place juste avant le verbe conjugué. À l'infinitif, on l'écrit avec se : se lever, s'endormir, se laver.", en: "A pronominal verb always comes with a reflexive pronoun (me, te, se, nous, vous, se), referring to the same person as the subject — like English -self pronouns. The pronoun goes right before the conjugated verb. In the infinitive, it's written with se: se lever, s'endormir, se laver." },
  t3_4_ex1: { fr: "se lever → je me lève, tu te lèves, il/elle se lève, nous nous levons, vous vous levez, ils/elles se lèvent", en: "se lever (to get up) → je me lève, tu te lèves, il/elle se lève, nous nous levons, vous vous levez, ils/elles se lèvent" },
  t3_4_ex2: { fr: "Je me réveille à sept heures.", en: "Je me réveille à sept heures. (I wake up at 7am.)" },
  t3_4_ex3: { fr: "Tu te brosses les dents ?", en: "Tu te brosses les dents? (Are you brushing your teeth?)" },
  t3_4_ex4: { fr: "Elle se maquille rapidement.", en: "Elle se maquille rapidement. (She puts on makeup quickly.)" },
  t3_4_ex5: { fr: "se doucher, s'habiller, se raser, se coucher, s'endormir, se reposer, s'amuser (vocabulaire du quotidien)", en: "se doucher (shower), s'habiller (get dressed), se raser (shave), se coucher (go to bed), s'endormir (fall asleep), se reposer (rest), s'amuser (have fun)" },
  t3_4_exercise: { fr: "Conjuguez « se coucher » à toutes les personnes.", en: "Conjugate se coucher (to go to bed) for every person." },
  t3_4_tryit: { fr: "Décrivez votre routine du matin en 3 phrases avec des verbes réfléchis : je me réveille..., je me..., je m'habille...", en: "Describe your morning routine in 3 sentences using reflexive verbs: je me réveille..., je me..., je m'habille..." },

  // 3.5 — Reflexive Verbs: Negative, Questions & Commands
  t3_5_obj: { fr: "mettre un verbe réfléchi à la forme négative, poser une question, et donner un ordre.", en: "put a reflexive verb in the negative, ask a question, and give a command." },
  t3_5_hook: { fr: "Les verbes réfléchis suivent presque les mêmes règles que les autres — sauf à l'impératif affirmatif, où le pronom fait un petit saut de place.", en: "Reflexive verbs follow almost the same rules as other verbs — except in the affirmative imperative, where the pronoun jumps to a new spot." },
  t3_5_expl: { fr: "À la négative, ne se place avant le pronom réfléchi et pas après le verbe : tu ne te reposes pas. Les questions se forment comme d'habitude (intonation, est-ce que, inversion). À l'impératif affirmatif, le pronom réfléchi passe après le verbe et s'attache par un trait d'union (te devient toi) : Lève-toi ! Mais à la forme négative, le pronom reste avant : Ne te lève pas !", en: "In the negative, ne goes before the reflexive pronoun and pas after the verb: tu ne te reposes pas. Questions form as usual (intonation, est-ce que, inversion). In the affirmative imperative, the reflexive pronoun moves after the verb and attaches with a hyphen (te becomes toi): Lève-toi! But in the negative, the pronoun stays before the verb: Ne te lève pas!" },
  t3_5_ex1: { fr: "Tu ne te reposes pas suffisamment.", en: "Tu ne te reposes pas suffisamment. (You don't rest enough.)" },
  t3_5_ex2: { fr: "Est-ce que vous vous brossez les dents souvent ?", en: "Est-ce que vous vous brossez les dents souvent? (Do you brush your teeth often?)" },
  t3_5_ex3: { fr: "Vous endormez-vous tard le week-end ?", en: "Vous endormez-vous tard le week-end? (Do you fall asleep late on weekends?)" },
  t3_5_ex4: { fr: "Lève-toi ! / Levez-vous ! / Levons-nous !", en: "Lève-toi! / Levez-vous! / Levons-nous! (Get up! — familiar/polite/let's)" },
  t3_5_ex5: { fr: "Ne te lève pas ! / Ne vous endormez pas devant la télé !", en: "Ne te lève pas! / Ne vous endormez pas devant la télé! (Don't get up! / Don't fall asleep in front of the TV!)" },
  t3_5_exercise: { fr: "Mettez à la forme négative : (1) Elle se maquille le week-end. (2) Nous nous levons tôt.", en: "Put in the negative: (1) Elle se maquille le week-end. (2) Nous nous levons tôt." },
  t3_5_tryit: { fr: "Donnez un ordre à un(e) ami(e) qui dort trop tard, en utilisant un verbe réfléchi à l'impératif.", en: "Give a command to a friend who's sleeping too late, using a reflexive verb in the imperative." },

  // 3.6 — Object Pronouns: le/la/les, lui/leur
  t3_6_obj: { fr: "remplacer un objet direct ou indirect par un pronom (le/la/les, lui/leur), et savoir les combiner.", en: "replace a direct or indirect object with a pronoun (le/la/les, lui/leur), and combine them correctly." },
  t3_6_hook: { fr: "Répéter « le livre » trois fois dans la même conversation, personne ne fait ça. Les pronoms objets existent pour éviter cette répétition.", en: "No one repeats \"the book\" three times in the same conversation. Object pronouns exist to avoid exactly that repetition." },
  t3_6_expl: { fr: "Le/la/les remplacent un objet direct (une personne ou une chose précise) ; lui/leur remplacent un objet indirect (introduit par à). Ces pronoms se placent juste avant le verbe conjugué. Quand une phrase a les deux à la fois, l'ordre est fixe : me/te/se/nous/vous, puis le/la/les, puis lui/leur, puis y et en en dernier.", en: "Le/la/les replace a direct object (a specific person or thing); lui/leur replace an indirect object (introduced by à). These pronouns go right before the conjugated verb. When a sentence has both, the order is fixed: me/te/se/nous/vous, then le/la/les, then lui/leur, then y and en last." },
  t3_6_ex1: { fr: "Je donne le livre à Marie. → Je le lui donne.", en: "Je donne le livre à Marie. → Je le lui donne. (I give the book to Marie. → I give it to her.)" },
  t3_6_ex2: { fr: "Tu m'offres cette écharpe ? → Tu me la donnes ?", en: "Tu m'offres cette écharpe? → Tu me la donnes? (Are you giving me that scarf? → Are you giving it to me?)" },
  t3_6_ex3: { fr: "Il envoie des mails à Corinne. → Il lui en envoie.", en: "Il envoie des mails à Corinne. → Il lui en envoie. (He sends emails to Corinne. → He sends her some.)" },
  t3_6_ex4: { fr: "Elle vous a retrouvés à la gare ? → Elle vous y a retrouvés ?", en: "Elle vous a retrouvés à la gare? → Elle vous y a retrouvés? (Did she meet you at the station? → Did she meet you there?)" },
  t3_6_ex5: { fr: "Je ne t'offre pas d'argent. → Je ne t'en offre pas. (à la négative, ne précède les deux pronoms)", en: "Je ne t'offre pas d'argent. → Je ne t'en offre pas. (in the negative, ne comes before both pronouns)" },
  t3_6_exercise: { fr: "Remplacez les mots en italique par des pronoms : « Je donne la pomme au professeur. » « Tu m'offres dix euros. »", en: "Replace the object words with pronouns: \"Je donne la pomme au professeur.\" \"Tu m'offres dix euros.\"" },
  t3_6_tryit: { fr: "Écrivez une phrase avec un objet direct ET un objet indirect (par exemple, donner un cadeau à quelqu'un), puis remplacez les deux par des pronoms.", en: "Write a sentence with both a direct AND an indirect object (e.g. giving someone a gift), then replace both with pronouns." },

  // 3.7 — Irregular Verbs You'll Use Constantly
  t3_7_obj: { fr: "conjuguer au présent les verbes irréguliers les plus fréquents : partir, venir, dire, lire, écrire, mettre.", en: "conjugate the most common irregular verbs in the present: partir, venir, dire, lire, écrire, mettre." },
  t3_7_hook: { fr: "Ces six verbes reviennent partout — dans les conversations, les livres, les chansons. Les apprendre maintenant vous fera gagner un temps précieux.", en: "These six verbs show up everywhere — in conversations, books, songs. Learning them now will save you a lot of time later." },
  t3_7_expl: { fr: "Chaque verbe irrégulier a ses propres surprises, mais certains partagent des patrons. Partir et venir suivent un schéma proche (le radical change entre singulier et pluriel). Dire, lire et écrire ont chacun leurs formes propres à retenir par cœur. Mettre garde le même radical à toutes les personnes du singulier.", en: "Each irregular verb has its own quirks, but some share patterns. Partir and venir follow a similar shape (the stem changes between singular and plural). Dire, lire, and écrire each have their own forms to memorize. Mettre keeps the same stem across all singular persons." },
  t3_7_ex1: { fr: "partir → je pars, tu pars, il part, nous partons, vous partez, ils partent", en: "partir (to leave) → je pars, tu pars, il part, nous partons, vous partez, ils partent" },
  t3_7_ex2: { fr: "venir → je viens, tu viens, il vient, nous venons, vous venez, ils viennent", en: "venir (to come) → je viens, tu viens, il vient, nous venons, vous venez, ils viennent" },
  t3_7_ex3: { fr: "dire → je dis, tu dis, il dit, nous disons, vous dites, ils disent", en: "dire (to say) → je dis, tu dis, il dit, nous disons, vous dites, ils disent" },
  t3_7_ex4: { fr: "lire → je lis, tu lis, il lit, nous lisons, vous lisez, ils lisent — écrire → j'écris, tu écris, il écrit, nous écrivons, vous écrivez, ils écrivent", en: "lire (to read) → je lis, tu lis, il lit, nous lisons, vous lisez, ils lisent — écrire (to write) → j'écris, tu écris, il écrit, nous écrivons, vous écrivez, ils écrivent" },
  t3_7_ex5: { fr: "mettre → je mets, tu mets, il met, nous mettons, vous mettez, ils mettent", en: "mettre (to put) → je mets, tu mets, il met, nous mettons, vous mettez, ils mettent" },
  t3_7_exercise: { fr: "Conjuguez « venir » et « dire » à la troisième personne du pluriel (ils/elles).", en: "Conjugate venir and dire in the third person plural (ils/elles)." },
  t3_7_tryit: { fr: "Écrivez trois phrases sur votre journée en utilisant trois de ces verbes irréguliers.", en: "Write three sentences about your day using three of these irregular verbs." },

  // 3.8 — Wanting, Being Able To, Having To
  t3_8_obj: { fr: "exprimer le désir, la capacité et l'obligation avec pouvoir, vouloir, devoir + infinitif.", en: "express desire, ability, and obligation with pouvoir, vouloir, devoir + infinitive." },
  t3_8_hook: { fr: "Trois petits verbes, un immense pouvoir d'expression : ce que vous voulez, ce que vous pouvez, ce que vous devez faire.", en: "Three small verbs, huge expressive power: what you want, what you can do, what you have to do." },
  t3_8_expl: { fr: "Pouvoir (capacité/permission), vouloir (désir), et devoir (obligation) sont tous suivis directement d'un infinitif, sans préposition. Tous les trois sont irréguliers au présent.", en: "Pouvoir (ability/permission), vouloir (desire), and devoir (obligation) are all followed directly by an infinitive, with no preposition. All three are irregular in the present." },
  t3_8_ex1: { fr: "pouvoir → je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent", en: "pouvoir (can/to be able to) → je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent" },
  t3_8_ex2: { fr: "vouloir → je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent", en: "vouloir (to want) → je veux, tu veux, il veut, nous voulons, vous voulez, ils veulent" },
  t3_8_ex3: { fr: "devoir → je dois, tu dois, il doit, nous devons, vous devez, ils doivent", en: "devoir (must/to have to) → je dois, tu dois, il doit, nous devons, vous devez, ils doivent" },
  t3_8_ex4: { fr: "Je veux apprendre le français.", en: "Je veux apprendre le français. (I want to learn French.)" },
  t3_8_ex5: { fr: "Tu dois finir ton travail avant de sortir. — Est-ce que je peux vous aider ?", en: "Tu dois finir ton travail avant de sortir. (You have to finish your work before going out.) — Est-ce que je peux vous aider? (Can I help you?)" },
  t3_8_exercise: { fr: "Complétez avec pouvoir, vouloir ou devoir : (1) Je ___ partir maintenant. (2) Tu ___ voyager cet été ? (3) Nous ___ étudier ce soir.", en: "Fill in with pouvoir, vouloir, or devoir: (1) Je ___ partir maintenant. (2) Tu ___ voyager cet été? (3) Nous ___ étudier ce soir." },
  t3_8_tryit: { fr: "Écrivez trois phrases sur vous-même : une avec vouloir, une avec pouvoir, une avec devoir.", en: "Write three sentences about yourself: one with vouloir, one with pouvoir, one with devoir." },

  // 3.9 — Asking Great Questions
  t3_9_obj: { fr: "poser des questions variées avec est-ce que et les pronoms interrogatifs (qui, quoi, où, quand, comment, pourquoi).", en: "ask varied questions using est-ce que and interrogative pronouns (qui, quoi, où, quand, comment, pourquoi)." },
  t3_9_hook: { fr: "Une bonne conversation vit de bonnes questions — et le français a un mot précis pour chaque type de réponse que vous cherchez.", en: "A good conversation runs on good questions — and French has a precise word for each type of answer you're looking for." },
  t3_9_expl: { fr: "Est-ce que transforme une affirmation en question sans changer l'ordre des mots. Les pronoms interrogatifs se placent en général au début de la phrase, souvent suivis de est-ce que : qui (personne), quoi (chose, souvent avec qu'est-ce que), où (lieu), quand (temps), comment (manière), pourquoi (raison).", en: "Est-ce que turns a statement into a question without changing word order. Interrogative pronouns generally go at the start of the sentence, often followed by est-ce que: qui (person), quoi (thing, often with qu'est-ce que), où (place), quand (time), comment (manner), pourquoi (reason)." },
  t3_9_ex1: { fr: "Est-ce que tu aimes voyager ?", en: "Est-ce que tu aimes voyager? (Do you like to travel?)" },
  t3_9_ex2: { fr: "Qui est-ce que tu attends ?", en: "Qui est-ce que tu attends? (Who are you waiting for?)" },
  t3_9_ex3: { fr: "Qu'est-ce que tu fais ce soir ?", en: "Qu'est-ce que tu fais ce soir? (What are you doing tonight?)" },
  t3_9_ex4: { fr: "Où est-ce que tu habites ? / Quand est-ce qu'on part ?", en: "Où est-ce que tu habites? (Where do you live?) / Quand est-ce qu'on part? (When are we leaving?)" },
  t3_9_ex5: { fr: "Comment est-ce que ça marche ? / Pourquoi est-ce que tu ris ?", en: "Comment est-ce que ça marche? (How does it work?) / Pourquoi est-ce que tu ris? (Why are you laughing?)" },
  t3_9_exercise: { fr: "Transformez en question avec le bon mot interrogatif : (1) Tu vas ___ (lieu) ? (2) Tu pars ___ (temps) ? (3) Tu fais ça ___ (manière) ?", en: "Turn into a question with the right interrogative word: (1) Tu vas ___ (place)? (2) Tu pars ___ (time)? (3) Tu fais ça ___ (manner)?" },
  t3_9_tryit: { fr: "Imaginez un jeu de « 20 questions » — écrivez 5 questions pour deviner un objet mystère, en variant qui/quoi/où/quand/comment/pourquoi.", en: "Imagine a game of \"20 Questions\" — write 5 questions to guess a mystery object, varying qui/quoi/où/quand/comment/pourquoi." },

  // 3.10 — Describing People and Things: Adverbs & Indefinite Words
  t3_10_obj: { fr: "ajouter de la nuance avec des adverbes de manière/fréquence, et utiliser tout, quelques, chacun, aucun.", en: "add nuance with adverbs of manner/frequency, and use tout, quelques, chacun, aucun." },
  t3_10_hook: { fr: "« Il travaille bien » et « il travaille très bien, mais rarement le lundi » — les adverbes transforment une phrase plate en description vivante.", en: "\"He works well\" and \"he works very well, but rarely on Mondays\" — adverbs turn a flat sentence into a vivid description." },
  t3_10_expl: { fr: "Les adverbes de manière (bien, mal, vite, lentement) et de fréquence (souvent, toujours, parfois, rarement, jamais) se placent en général juste après le verbe. Tout(e)(s) peut être adjectif (tous les jours) ou pronom (tout va bien). Quelques (adjectif, « some/a few »), chacun (pronom, « each one ») et aucun...ne (négatif, « none ») complètent la boîte à outils pour décrire des quantités.", en: "Adverbs of manner (bien, mal, vite, lentement) and frequency (souvent, toujours, parfois, rarement, jamais) usually go right after the verb. Tout(e)(s) can be an adjective (tous les jours) or a pronoun (tout va bien). Quelques (adjective, \"some/a few\"), chacun (pronoun, \"each one\"), and aucun...ne (negative, \"none\") round out the toolkit for describing quantities." },
  t3_10_ex1: { fr: "Il travaille bien mais lentement.", en: "Il travaille bien mais lentement. (He works well but slowly.)" },
  t3_10_ex2: { fr: "Elle voyage souvent, mais rarement seule.", en: "Elle voyage souvent, mais rarement seule. (She travels often, but rarely alone.)" },
  t3_10_ex3: { fr: "Nous avons roulé tout l'après-midi. (tout, adjectif) — Tout va bien ? (tout, pronom)", en: "Nous avons roulé tout l'après-midi. (tout as adjective — We drove all afternoon.) — Tout va bien? (tout as pronoun — Is everything OK?)" },
  t3_10_ex4: { fr: "J'ai lu quelques livres ce mois-ci.", en: "J'ai lu quelques livres ce mois-ci. (I've read a few books this month.)" },
  t3_10_ex5: { fr: "Chacun a son propre style. / Aucun ne pose de problème.", en: "Chacun a son propre style. (Each one has their own style.) / Aucun ne pose de problème. (None of them is a problem.)" },
  t3_10_exercise: { fr: "Complétez avec tout, quelques ou chacun : (1) J'ai ___ mes affaires. (2) Il reste ___ places. (3) ___ élève a son cahier.", en: "Fill in with tout, quelques, or chacun: (1) J'ai ___ mes affaires. (2) Il reste ___ places. (3) ___ élève a son cahier." },
  t3_10_tryit: { fr: "Décrivez une personne mystère en 3 phrases en utilisant un adverbe de fréquence et un mot indéfini (tout/quelques/chacun).", en: "Describe a mystery person in 3 sentences, using a frequency adverb and an indefinite word (tout/quelques/chacun)." },

  // ================= TRACK 4 =================
  t4_hero_eyebrow: { fr: "Track 4 · 5 leçons (d'autres à venir)", en: "Track 4 · 5 lessons (more coming)" },
  t4_hero_title: { fr: "Past, Future & Fluency", en: "Past, Future & Fluency" },
  t4_hero_desc: {
    fr: "Raconter ce qui s'est passé : le passé composé, ses formes régulières et irrégulières, et comment bien accorder le participe passé.",
    en: "Telling what happened: the passé composé, its regular and irregular forms, and how to agree the past participle correctly."
  },

  // 4.1 — Passé composé with avoir
  t4_1_obj: { fr: "former le passé composé avec avoir pour raconter des actions terminées.", en: "form the passé composé with avoir to talk about completed actions." },
  t4_1_hook: { fr: "Le français ne dit pas juste « I spoke » — il utilise une astuce à deux pièces : un petit « avoir » conjugué, plus un mot qui a changé de forme. Ensemble, ils racontent le passé.", en: "French doesn't just say \"I spoke\" — it uses a two-piece trick: a small conjugated \"avoir\", plus a word that's changed shape. Together, they tell the past." },
  t4_1_expl: { fr: "Le passé composé est le temps le plus utilisé pour raconter un événement terminé. Il se forme avec le présent de l'auxiliaire avoir + le participe passé du verbe. Pour les verbes réguliers : -er devient -é (parler → parlé), -ir devient -i (finir → fini), -re devient -u (vendre → vendu).", en: "The passé composé is the most commonly used tense for a completed event. It's formed with the present tense of avoir + the verb's past participle. For regular verbs: -er becomes -é (parler → parlé), -ir becomes -i (finir → fini), -re becomes -u (vendre → vendu)." },
  t4_1_ex1: { fr: "parler → j'ai parlé, tu as parlé, il a parlé, nous avons parlé, vous avez parlé, ils ont parlé", en: "parler (to speak) → j'ai parlé, tu as parlé, il a parlé, nous avons parlé, vous avez parlé, ils ont parlé" },
  t4_1_ex2: { fr: "J'ai acheté un livre. (acheter → acheté)", en: "J'ai acheté un livre. (I bought a book.)" },
  t4_1_ex3: { fr: "Nous avons fini de manger. (finir → fini)", en: "Nous avons fini de manger. (We finished eating.)" },
  t4_1_ex4: { fr: "Elles ont perdu leurs clés. (perdre → perdu)", en: "Elles ont perdu leurs clés. (They lost their keys.)" },
  t4_1_ex5: { fr: "As-tu vendu ta voiture ?", en: "As-tu vendu ta voiture? (Did you sell your car?)" },
  t4_1_exercise: { fr: "Mettez au passé composé : (1) nous écoutons (2) tu réfléchis (3) elles parlent.", en: "Put into the passé composé: (1) nous écoutons (2) tu réfléchis (3) elles parlent." },
  t4_1_tryit: { fr: "Racontez en 2 phrases au passé composé ce que vous avez mangé hier.", en: "Tell in 2 sentences, using the passé composé, what you ate yesterday." },

  // 4.2 — Irregular Past Participles
  t4_2_obj: { fr: "reconnaître et utiliser les participes passés irréguliers les plus fréquents.", en: "recognize and use the most common irregular past participles." },
  t4_2_hook: { fr: "Certains verbes refusent obstinément de suivre les règles -é/-i/-u — il faut simplement les apprendre par cœur, comme une petite liste de mots de passe.", en: "Some verbs stubbornly refuse the -é/-i/-u rules — you just have to memorize them, like a short list of passwords." },
  t4_2_expl: { fr: "Les participes passés irréguliers se regroupent en familles selon leur terminaison : -u (avoir→eu, boire→bu, pouvoir→pu, vouloir→voulu, voir→vu, savoir→su, lire→lu), -s (prendre→pris, mettre→mis, apprendre→appris), -t (faire→fait, dire→dit, écrire→écrit, ouvrir→ouvert), -i (dormir→dormi, rire→ri). Le verbe être a un participe passé irrégulier (été) mais s'utilise toujours avec avoir.", en: "Irregular past participles group into families by ending: -u (avoir→eu, boire→bu, pouvoir→pu, vouloir→voulu, voir→vu, savoir→su, lire→lu), -s (prendre→pris, mettre→mis, apprendre→appris), -t (faire→fait, dire→dit, écrire→écrit, ouvrir→ouvert), -i (dormir→dormi, rire→ri). The verb être has an irregular past participle (été) but is always used with avoir." },
  t4_2_ex1: { fr: "J'ai eu une bonne idée. (avoir → eu)", en: "J'ai eu une bonne idée. (I had a good idea.)" },
  t4_2_ex2: { fr: "Tu as bu un café ?", en: "Tu as bu un café? (Did you drink a coffee?)" },
  t4_2_ex3: { fr: "Nous avons fait le ménage. (faire → fait)", en: "Nous avons fait le ménage. (We did the housework.)" },
  t4_2_ex4: { fr: "Vous avez écrit une lettre ? (écrire → écrit)", en: "Vous avez écrit une lettre? (Did you write a letter?)" },
  t4_2_ex5: { fr: "J'ai mis mon manteau. (mettre → mis) — Ils ont dormi tard. (dormir → dormi)", en: "J'ai mis mon manteau. (I put on my coat.) — Ils ont dormi tard. (They slept late.)" },
  t4_2_exercise: { fr: "Associez chaque verbe à son participe passé : voir, prendre, faire, boire, dire, dormir.", en: "Match each verb to its past participle: voir, prendre, faire, boire, dire, dormir." },
  t4_2_tryit: { fr: "Écrivez trois phrases sur votre journée d'hier en utilisant trois participes passés irréguliers différents.", en: "Write three sentences about your day yesterday using three different irregular past participles." },

  // 4.3 — Negation, Questions & Time Words in the Past
  t4_3_obj: { fr: "mettre le passé composé à la forme négative et interrogative, et situer une action dans le temps.", en: "put the passé composé in the negative and question forms, and place an action in time." },
  t4_3_hook: { fr: "Raconter une histoire ne se limite pas à conjuguer un verbe — il faut aussi savoir dire « je n'ai pas fait ça » et « d'abord... puis... enfin ».", en: "Telling a story isn't just about conjugating a verb — you also need to say \"I didn't do that\" and \"first... then... finally\"." },
  t4_3_expl: { fr: "À la négative, ne...pas encadre seulement l'auxiliaire (avoir), pas le participe passé : je n'ai pas fini. Les questions se forment comme au présent (intonation, est-ce que, inversion) — en inversion, seul l'auxiliaire s'inverse avec le sujet : As-tu vu Hélène ? Les adverbes courts comme déjà, souvent, toujours se placent entre l'auxiliaire et le participe passé. Pour organiser un récit : d'abord, puis/ensuite, après, enfin/finalement.", en: "In the negative, ne...pas frames only the auxiliary (avoir), not the past participle: je n'ai pas fini. Questions form as in the present (intonation, est-ce que, inversion) — with inversion, only the auxiliary inverts with the subject: As-tu vu Hélène? Short adverbs like déjà, souvent, toujours go between the auxiliary and the past participle. To organize a story: d'abord, puis/ensuite, après, enfin/finalement." },
  t4_3_ex1: { fr: "Nous n'avons pas fait ce devoir.", en: "Nous n'avons pas fait ce devoir. (We didn't do that assignment.)" },
  t4_3_ex2: { fr: "As-tu déjà visité Paris ?", en: "As-tu déjà visité Paris? (Have you already visited Paris?)" },
  t4_3_ex3: { fr: "Je n'ai jamais voyagé en Asie.", en: "Je n'ai jamais voyagé en Asie. (I've never traveled in Asia.)" },
  t4_3_ex4: { fr: "D'abord, j'ai pris le petit-déjeuner ; ensuite, je suis parti(e).", en: "D'abord, j'ai pris le petit-déjeuner; ensuite, je suis parti(e). (First I had breakfast; then I left.)" },
  t4_3_ex5: { fr: "hier, avant-hier, la semaine dernière (expressions de temps utiles)", en: "hier (yesterday), avant-hier (the day before yesterday), la semaine dernière (last week)" },
  t4_3_exercise: { fr: "Mettez à la négative : « J'ai vu ce film. » Puis transformez en question avec inversion : « Vous avez lu ce livre. »", en: "Put in the negative: \"J'ai vu ce film.\" Then turn into a question using inversion: \"Vous avez lu ce livre.\"" },
  t4_3_tryit: { fr: "Racontez votre matinée d'hier en 4 phrases, en utilisant d'abord, puis, ensuite, enfin.", en: "Tell your morning yesterday in 4 sentences, using d'abord, puis, ensuite, enfin." },

  // 4.4 — Passé composé with être
  t4_4_obj: { fr: "reconnaître les verbes qui utilisent être au passé composé, et accorder le participe passé avec le sujet.", en: "recognize the verbs that use être in the passé composé, and agree the past participle with the subject." },
  t4_4_hook: { fr: "Une petite bande de verbes — souvent liés au mouvement — refuse d'utiliser avoir. Ils insistent pour utiliser être, et en plus, ils veulent que le participe s'accorde avec vous.", en: "A small band of verbs — often about movement — refuses to use avoir. They insist on être, and on top of that, they want the participle to agree with you." },
  t4_4_expl: { fr: "Un groupe limité de verbes (souvent de mouvement ou de changement d'état : aller, partir, arriver, rester, sortir, venir, monter, descendre, tomber, entrer, rentrer, retourner, revenir, devenir, mourir, naître) forme son passé composé avec être. Le participe passé s'accorde alors en genre et en nombre avec le sujet : on ajoute -e au féminin, -s au pluriel.", en: "A limited group of verbs (often about movement or change of state: aller, partir, arriver, rester, sortir, venir, monter, descendre, tomber, entrer, rentrer, retourner, revenir, devenir, mourir, naître) forms its passé composé with être. The past participle then agrees in gender and number with the subject: add -e for feminine, -s for plural." },
  t4_4_ex1: { fr: "je suis allé(e), elle est allée, ils sont allés, elles sont allées", en: "je suis allé(e), elle est allée, ils sont allés, elles sont allées (I/she/they went)" },
  t4_4_ex2: { fr: "Marie est arrivée en retard.", en: "Marie est arrivée en retard. (Marie arrived late.)" },
  t4_4_ex3: { fr: "Nous sommes rentrés tard hier soir.", en: "Nous sommes rentrés tard hier soir. (We got home late last night.)" },
  t4_4_ex4: { fr: "Elle est née à Kampala.", en: "Elle est née à Kampala. (She was born in Kampala.)" },
  t4_4_ex5: { fr: "Ils sont restés trois jours.", en: "Ils sont restés trois jours. (They stayed three days.)" },
  t4_4_exercise: { fr: "Conjuguez « partir » au passé composé pour « elle » et pour « ils ».", en: "Conjugate partir (to leave) in the passé composé for \"elle\" and for \"ils\"." },
  t4_4_tryit: { fr: "Écrivez deux phrases sur un voyage (réel ou imaginaire) en utilisant deux verbes de la liste être (arriver, partir, rester...).", en: "Write two sentences about a trip (real or imaginary) using two verbs from the être list (arriver, partir, rester...)." },

  // 4.5 — Reflexive Verbs in the Past
  t4_5_obj: { fr: "conjuguer les verbes réfléchis au passé composé, et savoir quand accorder le participe passé.", en: "conjugate reflexive verbs in the passé composé, and know when to agree the past participle." },
  t4_5_hook: { fr: "Tous les verbes réfléchis utilisent être au passé — logique, puisqu'ils parlent déjà de « soi-même ». Mais l'accord du participe passé cache un petit piège.", en: "All reflexive verbs use être in the past — makes sense, since they're already about \"oneself\". But the past participle agreement hides a small trap." },
  t4_5_expl: { fr: "Tous les verbes pronominaux (réfléchis) se conjuguent avec être au passé composé, et le participe passé s'accorde généralement avec le pronom réfléchi — donc avec le sujet : elle s'est levée. Exception : si le verbe est suivi d'un objet direct (souvent une partie du corps), il n'y a pas d'accord : elle s'est lavé les mains (mais elle s'est lavée, sans objet direct).", en: "All pronominal (reflexive) verbs are conjugated with être in the passé composé, and the past participle generally agrees with the reflexive pronoun — so with the subject: elle s'est levée. Exception: if the verb is followed by a direct object (often a body part), there's no agreement: elle s'est lavé les mains (but elle s'est lavée, with no direct object)." },
  t4_5_ex1: { fr: "Hier, elle s'est levée vers six heures.", en: "Hier, elle s'est levée vers six heures. (Yesterday, she got up around six.)" },
  t4_5_ex2: { fr: "Nous nous sommes rencontrés à Paris.", en: "Nous nous sommes rencontrés à Paris. (We met each other in Paris.)" },
  t4_5_ex3: { fr: "Hélène s'est lavée. (accord : « s' » est objet direct)", en: "Hélène s'est lavée. (agreement: \"s'\" is the direct object — Hélène washed up.)" },
  t4_5_ex4: { fr: "Hélène s'est lavé les mains. (pas d'accord : « les mains » est l'objet direct)", en: "Hélène s'est lavé les mains. (no agreement: \"les mains\" is the direct object — Hélène washed her hands.)" },
  t4_5_ex5: { fr: "Ils se sont téléphoné. (jamais d'accord avec téléphoner, verbe indirect)", en: "Ils se sont téléphoné. (never agrees with téléphoner, an indirect verb — They phoned each other.)" },
  t4_5_exercise: { fr: "Accordez ou non le participe passé : (1) Elle s'est (réveillé) à sept heures. (2) Nous nous sommes (brossé) les dents. (3) Ils se sont (rencontré) hier.", en: "Agree or don't agree the past participle: (1) Elle s'est (réveillé) à sept heures. (2) Nous nous sommes (brossé) les dents. (3) Ils se sont (rencontré) hier." },
  t4_5_tryit: { fr: "Racontez votre réveil de ce matin en 2 phrases avec des verbes réfléchis au passé composé.", en: "Tell how you woke up this morning in 2 sentences, using reflexive verbs in the passé composé." },

  // 4.6 — The Imperfect: Formation
  t4_6_obj: { fr: "former l'imparfait, le temps des habitudes et des descriptions passées.", en: "form the imparfait, the tense for habits and descriptions in the past." },
  t4_6_hook: { fr: "Le passé composé raconte ce qui s'est passé ; l'imparfait peint le décor autour — le temps qu'il faisait, ce qu'on faisait d'habitude.", en: "The passé composé tells what happened; the imparfait paints the scenery around it — what the weather was like, what you used to do." },
  t4_6_expl: { fr: "Pour former l'imparfait, on part de la forme « nous » du présent, on enlève -ons, et on ajoute : -ais, -ais, -ait, -ions, -iez, -aient. Seul être a un radical irrégulier (ét-). C'est le temps le plus régulier du français — presque tous les verbes suivent ce même patron.", en: "To form the imparfait, take the present-tense \"nous\" form, drop -ons, and add: -ais, -ais, -ait, -ions, -iez, -aient. Only être has an irregular stem (ét-). It's French's most regular tense — almost every verb follows this same pattern." },
  t4_6_ex1: { fr: "nous parlons → je parlais, tu parlais, il parlait, nous parlions, vous parliez, ils parlaient", en: "nous parlons → je parlais, tu parlais, il parlait, nous parlions, vous parliez, ils parlaient" },
  t4_6_ex2: { fr: "nous finissons → je finissais", en: "nous finissons → je finissais (I was finishing)" },
  t4_6_ex3: { fr: "nous attendons → j'attendais", en: "nous attendons → j'attendais (I was waiting)" },
  t4_6_ex4: { fr: "être → j'étais, tu étais, il était, nous étions, vous étiez, ils étaient", en: "être (to be) → j'étais, tu étais, il était, nous étions, vous étiez, ils étaient" },
  t4_6_ex5: { fr: "nous mangeons → je mangeais (mais nous mangions, sans le e supplémentaire)", en: "nous mangeons → je mangeais (but nous mangions, without the extra e)" },
  t4_6_exercise: { fr: "Conjuguez « choisir » à l'imparfait pour toutes les personnes.", en: "Conjugate choisir (to choose) in the imparfait for every person." },
  t4_6_tryit: { fr: "Décrivez votre vie quand vous aviez dix ans, en 3 phrases à l'imparfait : j'habitais..., je jouais..., j'aimais...", en: "Describe your life when you were ten, in 3 sentences using the imparfait: j'habitais..., je jouais..., j'aimais..." },

  // 4.7 — Imparfait vs Passé Composé
  t4_7_obj: { fr: "choisir entre l'imparfait et le passé composé pour raconter une histoire.", en: "choose between the imparfait and the passé composé when telling a story." },
  t4_7_hook: { fr: "« Il pleuvait quand je suis sorti. » Deux temps du passé, une seule phrase — et chacun a un rôle bien précis.", en: "\"Il pleuvait quand je suis sorti.\" Two past tenses, one sentence — and each has a very specific job." },
  t4_7_expl: { fr: "Le passé composé raconte une action ponctuelle, terminée, ou une suite d'événements. L'imparfait décrit le décor, une habitude, ou un état continu — sans préciser de début ni de fin. Très souvent, l'imparfait pose le décor et le passé composé y introduit un événement soudain qui « interrompt » la scène.", en: "The passé composé tells a one-time, completed action, or a sequence of events. The imparfait describes the scenery, a habit, or an ongoing state — with no specific beginning or end. Very often, the imparfait sets the scene and the passé composé introduces a sudden event that \"interrupts\" it." },
  t4_7_ex1: { fr: "Il faisait beau quand je suis arrivée à Paris. (imparfait = décor, passé composé = événement)", en: "Il faisait beau quand je suis arrivée à Paris. (imparfait = scenery, passé composé = event — The weather was nice when I arrived in Paris.)" },
  t4_7_ex2: { fr: "Nous nous reposions quand Éric a téléphoné.", en: "Nous nous reposions quand Éric a téléphoné. (We were resting when Éric called.)" },
  t4_7_ex3: { fr: "Quand j'étais jeune, j'allais chez ma tante chaque été. (habitude = imparfait)", en: "Quand j'étais jeune, j'allais chez ma tante chaque été. (habit = imparfait — When I was young, I used to go to my aunt's every summer.)" },
  t4_7_ex4: { fr: "Hier, je suis allée deux fois au marché. (action comptée = passé composé)", en: "Hier, je suis allée deux fois au marché. (counted action = passé composé — Yesterday I went to the market twice.)" },
  t4_7_ex5: { fr: "J'avais faim quand je me suis réveillé.", en: "J'avais faim quand je me suis réveillé. (I was hungry when I woke up.)" },
  t4_7_exercise: { fr: "Choisissez le bon temps : « Il (pleuvoir) quand nous (sortir). »", en: "Choose the right tense: \"Il (pleuvoir) quand nous (sortir).\" (It was raining when we went out.)" },
  t4_7_tryit: { fr: "Racontez un souvenir d'enfance en 3-4 phrases, en mélangeant imparfait (décor/habitudes) et passé composé (un événement précis).", en: "Tell a childhood memory in 3-4 sentences, mixing imparfait (scenery/habits) and passé composé (one specific event)." },

  // 4.8 — The Future Tense
  t4_8_obj: { fr: "former et utiliser le futur simple pour parler de projets et de certitudes.", en: "form and use the future tense to talk about plans and certainties." },
  t4_8_hook: { fr: "« Je vais partir » (futur proche) et « je partirai » (futur simple) parlent tous les deux de l'avenir — mais le futur simple sonne un peu plus sûr, un peu plus formel.", en: "\"Je vais partir\" (near future) and \"je partirai\" (simple future) both talk about the future — but the simple future sounds a bit more certain, a bit more formal." },
  t4_8_expl: { fr: "Le futur simple s'obtient en ajoutant -ai, -as, -a, -ons, -ez, -ont directement à l'infinitif (les verbes en -re perdent leur -e final). Certains verbes ont un radical irrégulier à apprendre par cœur : être→ser-, avoir→aur-, aller→ir-, faire→fer-, pouvoir→pourr-, vouloir→voudr-, venir→viendr-. Avec si + présent, la proposition principale se met au futur.", en: "The simple future is formed by adding -ai, -as, -a, -ons, -ez, -ont directly to the infinitive (-re verbs drop the final -e). Some verbs have an irregular stem to memorize: être→ser-, avoir→aur-, aller→ir-, faire→fer-, pouvoir→pourr-, vouloir→voudr-, venir→viendr-. With si + present tense, the main clause goes in the future." },
  t4_8_ex1: { fr: "parler → je parlerai, tu parleras, il parlera, nous parlerons, vous parlerez, ils parleront", en: "parler (to speak) → je parlerai, tu parleras, il parlera, nous parlerons, vous parlerez, ils parleront" },
  t4_8_ex2: { fr: "Je serai à Boston demain. (être → ser-)", en: "Je serai à Boston demain. (I will be in Boston tomorrow.)" },
  t4_8_ex3: { fr: "Nous devrons chercher une vidéo. (devoir → devr-)", en: "Nous devrons chercher une vidéo. (We will have to look for a video.)" },
  t4_8_ex4: { fr: "Si tu le veux, je prendrai le métro. (si + présent, futur dans la proposition principale)", en: "Si tu le veux, je prendrai le métro. (If you want, I'll take the metro.)" },
  t4_8_ex5: { fr: "Quand Marthe arrivera, nous déjeunerons. (les deux verbes au futur après quand)", en: "Quand Marthe arrivera, nous déjeunerons. (When Marthe arrives, we'll have lunch — both verbs in the future after quand)" },
  t4_8_exercise: { fr: "Mettez au futur : (1) nous/prendre le train (2) tu/pouvoir venir (3) il/falloir partir tôt.", en: "Put into the future: (1) nous/prendre le train (2) tu/pouvoir venir (3) il/falloir partir tôt." },
  t4_8_tryit: { fr: "Écrivez trois phrases sur vos projets pour l'année prochaine, au futur simple.", en: "Write three sentences about your plans for next year, using the simple future." },

  // 4.9 — The Conditional
  t4_9_obj: { fr: "utiliser le conditionnel pour être poli, donner un conseil, ou imaginer une situation hypothétique.", en: "use the conditional to be polite, give advice, or imagine a hypothetical situation." },
  t4_9_hook: { fr: "« Je veux un café » sonne un peu brusque. « Je voudrais un café » — voilà la politesse française en une seule syllabe changée.", en: "\"Je veux un café\" sounds a bit blunt. \"Je voudrais un café\" — that's French politeness in one changed syllable." },
  t4_9_expl: { fr: "Le conditionnel utilise les mêmes radicaux irréguliers que le futur, mais avec les terminaisons de l'imparfait (-ais, -ais, -ait, -ions, -iez, -aient). Il sert à demander poliment, à donner un conseil avec devoir, et dans les phrases avec si : si + imparfait, puis conditionnel dans la proposition principale.", en: "The conditional uses the same irregular stems as the future, but with the imparfait's endings (-ais, -ais, -ait, -ions, -iez, -aient). It's used to ask politely, give advice with devoir, and in si-sentences: si + imparfait, then conditional in the main clause." },
  t4_9_ex1: { fr: "Je voudrais deux cafés, s'il vous plaît. (demande polie)", en: "Je voudrais deux cafés, s'il vous plaît. (polite request — I would like two coffees, please.)" },
  t4_9_ex2: { fr: "Pourriez-vous m'aider ?", en: "Pourriez-vous m'aider? (Could you help me?)" },
  t4_9_ex3: { fr: "Tu devrais faire plus d'exercice. (conseil)", en: "Tu devrais faire plus d'exercice. (advice — You should exercise more.)" },
  t4_9_ex4: { fr: "Si j'avais le temps, je voyagerais plus. (si + imparfait → conditionnel)", en: "Si j'avais le temps, je voyagerais plus. (If I had time, I would travel more.)" },
  t4_9_ex5: { fr: "Si tu venais, je serais content(e).", en: "Si tu venais, je serais content(e). (If you came, I would be happy.)" },
  t4_9_exercise: { fr: "Transformez en demande polie : « Je veux un verre d'eau. » Puis complétez : « Si j'avais assez d'argent, je... »", en: "Turn into a polite request: \"Je veux un verre d'eau.\" Then complete: \"Si j'avais assez d'argent, je...\"" },
  t4_9_tryit: { fr: "Donnez un conseil à un ami avec « tu devrais... », puis écrivez une phrase hypothétique avec « si j'étais..., je... »", en: "Give a friend advice using \"tu devrais...\", then write a hypothetical sentence with \"si j'étais..., je...\"" },

  // 4.10 — The Subjunctive: The Basics
  t4_10_obj: { fr: "reconnaître quand utiliser le subjonctif, et former ses formes régulières.", en: "recognize when to use the subjunctive, and form its regular forms." },
  t4_10_hook: { fr: "« Il faut que tu viennes » — ce petit changement après « que » est le subjonctif, le mode des souhaits, des nécessités et des sentiments.", en: "\"Il faut que tu viennes\" — that small change after \"que\" is the subjunctive, the mood of wishes, necessity, and feelings." },
  t4_10_expl: { fr: "Le subjonctif apparaît presque toujours dans une proposition introduite par « que », après une expression de nécessité, de volonté ou de sentiment (il faut que, il est important que, je veux que...). Pour le former, on part de la forme « ils » du présent, on enlève -ent, et on ajoute -e, -es, -e, -ions, -iez, -ent. Être et avoir sont irréguliers.", en: "The subjunctive almost always appears in a clause introduced by \"que\", after an expression of necessity, will, or feeling (il faut que, il est important que, je veux que...). To form it, take the present-tense \"ils\" form, drop -ent, and add -e, -es, -e, -ions, -iez, -ent. Être and avoir are irregular." },
  t4_10_ex1: { fr: "il faut que tu fasses tes devoirs (faire → fasse)", en: "il faut que tu fasses tes devoirs (you need to do your homework)" },
  t4_10_ex2: { fr: "il est important que nous soyons à l'heure (être, irrégulier)", en: "il est important que nous soyons à l'heure (it's important that we're on time — être is irregular)" },
  t4_10_ex3: { fr: "je veux que tu viennes (venir, radical irrégulier)", en: "je veux que tu viennes (I want you to come — venir has an irregular stem)" },
  t4_10_ex4: { fr: "il ne faut pas que vous partiez trop tard", en: "il ne faut pas que vous partiez trop tard (you mustn't leave too late)" },
  t4_10_ex5: { fr: "il est nécessaire qu'elle sache la réponse (savoir, irrégulier)", en: "il est nécessaire qu'elle sache la réponse (she needs to know the answer — savoir is irregular)" },
  t4_10_exercise: { fr: "Mettez au subjonctif : « il faut que tu (finir) ton travail », « il est important que nous (être) présents. »", en: "Put into the subjunctive: \"il faut que tu (finir) ton travail\", \"il est important que nous (être) présents.\"" },
  t4_10_tryit: { fr: "Complétez trois phrases commençant par « Il faut que je... », « Il est important que... », en utilisant le subjonctif.", en: "Complete three sentences starting with \"Il faut que je...\", \"Il est important que...\", using the subjunctive." },

  // 4.11 — Review & Confidence Check
  t4_11_obj: { fr: "consolider tous les temps appris jusqu'ici en racontant sa semaine.", en: "consolidate all the tenses learned so far by telling the story of your week." },
  t4_11_hook: { fr: "Le meilleur test pour savoir si une règle est vraiment apprise ? L'utiliser dans une histoire, pas dans un exercice isolé.", en: "The best test of whether a rule is truly learned? Using it in a story, not in an isolated exercise." },
  t4_11_expl: { fr: "Une bonne histoire « ma semaine » mélange naturellement les temps : le passé composé pour les événements ponctuels, l'imparfait pour le contexte et les habitudes, le présent pour les faits actuels, et le futur (ou futur proche) pour ce qui vient. Essayez d'utiliser au moins un exemple de chaque temps déjà appris.", en: "A good \"my week\" story naturally mixes tenses: passé composé for one-time events, imparfait for context and habits, present for current facts, and future (or near future) for what's coming. Try to use at least one example of each tense learned so far." },
  t4_11_ex1: { fr: "Lundi, j'ai commencé un nouveau projet. (passé composé)", en: "Lundi, j'ai commencé un nouveau projet. (passé composé — Monday, I started a new project.)" },
  t4_11_ex2: { fr: "Il faisait beau toute la semaine. (imparfait)", en: "Il faisait beau toute la semaine. (imparfait — The weather was nice all week.)" },
  t4_11_ex3: { fr: "En ce moment, je travaille sur mon site web. (présent)", en: "En ce moment, je travaille sur mon site web. (present — Right now, I'm working on my website.)" },
  t4_11_ex4: { fr: "Demain, je vais me reposer. (futur proche)", en: "Demain, je vais me reposer. (near future — Tomorrow, I'm going to rest.)" },
  t4_11_ex5: { fr: "J'espère que je réussirai mes examens. (futur simple)", en: "J'espère que je réussirai mes examens. (simple future — I hope I'll pass my exams.)" },
  t4_11_exercise: { fr: "Relisez vos leçons du Track 4 (4.1 à 4.10) et notez un exemple personnel pour chaque temps.", en: "Look back through your Track 4 lessons (4.1 to 4.10) and jot down one personal example for each tense." },
  t4_11_tryit: { fr: "Écrivez « Ma semaine » en 6-8 phrases, en utilisant au moins le présent, le passé composé, l'imparfait et le futur (proche ou simple).", en: "Write \"Ma semaine\" in 6-8 sentences, using at least the present, passé composé, imparfait, and future (near or simple)." },

  about_eyebrow: { fr: "Un peu plus sur moi", en: "A little about me" },
  about_title: { fr: "À propos", en: "About" },
  about_text: {
    fr: "Passionné(e) de français basé(e) à Kampala. Ici, on m'appelle « L'Affaires Étrangères », un clin d'œil à Gerald de Paris, mon nom de plume pour ce carnet.",
    en: "A French enthusiast based in Kampala. Around here, people call me \"The Foreign Affairs Guy\", a nod to Gerald de Paris, my pen name for this notebook."
  },
  about_ph_photo: { fr: "Votre photo ici", en: "Your photo here" },

  footer_title: { fr: "Le Carnet Ougandais", en: "Le Carnet Ougandais" },
  footer_tagline: { fr: "Français & culture, depuis Kampala.", en: "French & culture, from Kampala." },
  footer_fine: { fr: "Préparé par Gerald de Paris, alias L'Affaires Étrangères.", en: "Prepared by Gerald de Paris, aka The Foreign Affairs Guy." },

  lock_title: { fr: "Pas de cours pour le moment", en: "No Class at the Moment" },
  lock_text: {
    fr: "Ce carnet n'ouvre que pendant les cours en direct. Il n'y a pas de leçon en ce moment, mais nous serons bientôt de retour. À bientôt en cours !",
    en: "This notebook only opens during live classes. There's no lesson in session right now, but we'll be back soon. See you in class!"
  },
  lock_sign: { fr: "— Gérard de Paris", en: "— Gérard de Paris" },

  // ---------- shared lesson-page labels ----------
  lbl_objective: { fr: "Objectif :", en: "Objective:" },
  lbl_explanation: { fr: "Explication", en: "Explanation" },
  lbl_examples: { fr: "Exemples", en: "Examples" },
  lbl_exercise: { fr: "Exercice", en: "Exercise" },
  lbl_tryit: { fr: "À vous", en: "Your turn" },
  lbl_why_matters: { fr: "Pourquoi c'est utile", en: "Why this matters" },
  lbl_reference: { fr: "Repère rapide", en: "Quick reference" },
  lbl_natural_examples: { fr: "Exemples naturels et sens en anglais", en: "Natural French examples and English meaning" },
  lbl_common_mistake: { fr: "Erreur fréquente", en: "Common mistake" },
  lbl_quick_check: { fr: "Vérification rapide", en: "Quick check" },
  lbl_guided_exercise: { fr: "Exercice guidé", en: "Guided exercise" },
  lbl_communication_exercise: { fr: "Exercice de communication", en: "Real communication exercise" },
  lbl_your_turn: { fr: "À vous", en: "Your Turn" },

  t3_1_heading: { fr: "3.1 Négations avancées", en: "3.1 Advanced Negation" },
  t3_2_heading: { fr: "3.2 Ne...que et réponses courtes", en: "3.2 Ne...que and Short Answers" },
  t3_3_heading: { fr: "3.3 Pronoms toniques", en: "3.3 Stressed Pronouns" },
  t3_4_heading: { fr: "3.4 Verbes réfléchis", en: "3.4 Reflexive Verbs" },
  t3_5_heading: { fr: "3.5 Réfléchis : négation et ordres", en: "3.5 Reflexives: Negation and Commands" },
  t3_6_heading: { fr: "3.6 Pronoms objets", en: "3.6 Object Pronouns" },
  t3_7_heading: { fr: "3.7 Verbes irréguliers clés", en: "3.7 Key Irregular Verbs" },
  t3_8_heading: { fr: "3.8 Pouvoir, vouloir, devoir", en: "3.8 Can, Want, Must" },
  t3_9_heading: { fr: "3.9 Poser des questions", en: "3.9 Asking Questions" },
  t3_10_heading: { fr: "3.10 Adverbes et mots indéfinis", en: "3.10 Adverbs and Indefinite Words" },
  lbl_back: { fr: "← Retour aux ressources", en: "← Back to resources" },

  // ================= TRACK 1 =================
  t1_hero_eyebrow: { fr: "Track 1 · 5 leçons", en: "Track 1 · 5 lessons" },
  t1_hero_title: { fr: "Sound & Survival", en: "Sound & Survival" },
  t1_hero_desc: {
    fr: "Des sons français à vos premiers échanges : prononcer, saluer, donner une instruction et répondre simplement.",
    en: "From French sounds to your first exchanges: pronounce, greet, give an instruction, and answer simply."
  },
  t1_next_label: { fr: "→ Suite :", en: "→ Next:" },
  t1_next_link: { fr: "Track 2 — Core Grammar", en: "Track 2 — Core Grammar" },

  t1_1_title: { fr: "1.1 Hello, French!", en: "1.1 Hello, French!" },
  t1_2_title: { fr: "1.2 Les sons et la prononciation", en: "1.2 French Sounds & Pronunciation" },
  t1_3_title: { fr: "1.3 Bonjour et au revoir", en: "1.3 Say Hello & Goodbye Like a Local" },
  t1_4_title: { fr: "1.4 Donner des instructions simples", en: "1.4 Giving Simple Commands" },
  t1_5_title: { fr: "1.5 Oui, non et si", en: "1.5 Yes, No & Everything in Between" },
  t1_1_heading: { fr: "Hello, French!", en: "Hello, French!" },
  t1_2_heading: { fr: "Les sons et la prononciation", en: "French Sounds & Pronunciation" },
  t1_3_heading: { fr: "Say Hello & Goodbye Like a Local", en: "Say Hello & Goodbye Like a Local" },
  t1_4_heading: { fr: "Giving Simple Commands", en: "Giving Simple Commands" },
  t1_5_heading: { fr: "Yes, No, and Everything In Between", en: "Yes, No, and Everything In Between" },
  t1_1_alpha_caption: { fr: "L'alphabet français", en: "The French alphabet" },
  t1_1_alpha_letter: { fr: "Lettre", en: "Letter" },
  t1_1_alpha_sound: { fr: "Nom français / prononciation", en: "French name / pronunciation" },

  // 1.1 — Hello, French!
  t1_1_obj: { fr: "À la fin de cette leçon, vous pouvez épeler votre nom et prononcer quelques mots français familiers avec confiance.", en: "By the end of this lesson, you can spell your name and pronounce a few familiar French words with confidence." },
  t1_1_hook: { fr: "Bienvenue ! On commence par les sons, parce qu'avant de faire une phrase, il faut oser la dire. Beaucoup de mots français ressemblent à l'anglais à l'écrit ; aujourd'hui, vous apprenez à leur donner une voix française.", en: "Welcome! We start with sounds, because before you make a sentence, you need to feel brave enough to say it. Many French words look like English in writing; today, you learn to give them a French voice." },
  t1_1_c1_title: { fr: "L'alphabet d'abord", en: "The alphabet first" },
  t1_1_c1_text: { fr: "Les 26 lettres sont les mêmes qu'en anglais, mais leurs noms changent. C'est très utile pour épeler votre nom, une adresse ou un mot que l'autre personne ne comprend pas.", en: "The 26 letters are the same as in English, but their names change. This is useful for spelling your name, an address, or a word the other person does not understand." },
  t1_1_alpha_note: { fr: "Les aides de prononciation sont approximatives. Le R français se fait au fond de la bouche, sans le rouler comme en espagnol. Le H ne se prononce pas dans les mots ordinaires.", en: "Pronunciation guides are approximate. The French R is made at the back of the mouth, not rolled like Spanish. H is not pronounced in ordinary words." },
  t1_1_c2_title: { fr: "Les mots-cousins", en: "Cognates: words you almost know" },
  t1_1_c2_text: { fr: "nation, restaurant, information : vous connaissez déjà le sens de beaucoup de mots. Le travail, maintenant, c'est de les dire avec un rythme français.", en: "nation, restaurant, information: you already know many meanings. The work now is to say them with a French rhythm." },
  t1_1_c3_title: { fr: "Le rythme français", en: "French rhythm" },
  t1_1_c3_text: { fr: "En français, le rythme est assez régulier. On ne frappe pas très fort une syllabe au milieu du mot ; la voix avance doucement vers la fin du groupe.", en: "In French, the rhythm is fairly even. You do not hit one middle syllable very hard; your voice moves gently toward the end of the group." },
  t1_1_c4_title: { fr: "Une première liaison", en: "Your first liaison" },
  t1_1_c4_text: { fr: "Parfois, une consonne finale normalement muette se prononce devant une voyelle. Dans vous allez, le s de vous sonne comme z : vous‿allez.", en: "Sometimes a normally silent final consonant is pronounced before a vowel. In vous allez, the s in vous sounds like z: vous‿allez." },
  t1_1_ex1: { fr: "nation → aide approximative : na-syon", en: "nation → approximate guide: na-syon" },
  t1_1_ex2: { fr: "restaurant → aide approximative : res-to-ran", en: "restaurant → approximate guide: res-to-rahn" },
  t1_1_ex3: { fr: "information → aide approximative : an-for-ma-syon", en: "information → approximate guide: an-for-ma-syon" },
  t1_1_ex4: { fr: "vous allez → liaison : vous‿allez", en: "vous allez → liaison: vous‿allez" },
  t1_1_ex5: { fr: "les idées → liaison : les‿idées", en: "les idées → liaison: les‿idées" },
  t1_1_ex6: { fr: "C'est vraiment bon.", en: "C'est vraiment bon. — It's really good." },
  t1_1_exercise: { fr: "Enquête sur l'alphabet : une personne épelle un nom avec les noms anglais des lettres. Repérez les lettres qui risquent d'être mal comprises et réécrivez l'épellation avec les noms français. Comparez ensuite le nom des voyelles à leur prononciation dans des mots.", en: "Alphabet investigation: someone spells a name using English letter names. Identify the letters most likely to be misunderstood and rewrite the spelling using French letter names. Then compare vowel letter names with their pronunciation inside words." },
  t1_1_tryit: { fr: "Défi d'identité : demandez à un partenaire d'épeler un nom de ville ou un nom de famille. Notez-le, vérifiez les lettres incertaines et expliquez pourquoi le nom d'une lettre ne donne pas toujours son son dans un mot.", en: "Identity challenge: ask a partner to spell a town or surname. Write it down, check uncertain letters and explain why a letter's name does not always tell you its sound inside a word." },

  // 1.2 — Vowels That Change Everything
  t1_2_obj: { fr: "Reconnaître les modèles d'écriture français courants et prononcer les mots familiers avec plus d'assurance.", en: "Recognise common French spelling patterns and pronounce familiar words more confidently." },
  t1_2_hook: { fr: "La prononciation devient plus facile quand on reconnaît les modèles dans l'écriture. Utilisez cette leçon comme référence lorsque vous découvrez de nouveaux mots.", en: "French pronunciation becomes easier when you recognise patterns in spelling. Use this lesson as a reference as you meet new words." },
  t1_2_expl: { fr: "Les accents vous aident à choisir le son : é est fermé, comme dans été ; è et ê sont plus ouverts, comme dans père et être. Les voyelles nasales se prononcent avec l'air qui passe un peu par le nez : an/en, on, in/ain, un. Ne prononcez pas un n fort à la fin. Oi se dit comme dans moi. Ui n'est pas simplement “wi” : commencez avec les lèvres de u, puis glissez vers i, comme dans huit et fruit.", en: "Accents help you choose the sound: é is closed, as in été; è and ê are more open, as in père and être. Nasal vowels are pronounced with some air passing through the nose: an/en, on, in/ain, un. Do not pronounce a strong final n. Oi sounds like moi. Ui is not simply “wee”: start with the lip position for French u, then glide toward i, as in huit and fruit." },
  t1_2_ex1: { fr: "été / être — deux sons de e à comparer", en: "été / être — two e sounds to compare" },
  t1_2_ex2: { fr: "élève / préféré — écoutez les é et è", en: "élève / préféré — listen for é and è" },
  t1_2_ex3: { fr: "père / mère — le son è est ouvert", en: "père / mère — the è sound is open" },
  t1_2_ex4: { fr: "pain, vin, bon, un — voyelles nasales", en: "pain, vin, bon, un — nasal vowels" },
  t1_2_ex5: { fr: "moi, voiture — oi ; huit, fruit — ui", en: "moi, voiture — oi; huit, fruit — ui" },
  t1_2_exercise: { fr: "Rétablissez les accents manquants dans un texte, classez les modèles vocaliques de mots nouveaux et trouvez le mot qui ne partage pas le même modèle de prononciation dans chaque groupe. Justifiez vos choix.", en: "Restore missing accents in a text, classify vowel patterns in unfamiliar words, and identify the word that does not share the same pronunciation pattern in each group. Explain your choices." },
  t1_2_tryit: { fr: "Lisez un court paragraphe contenant des accents, des combinaisons de voyelles, des graphies nasales et des consonnes finales. Marquez les modèles reconnus, puis lisez-le à voix haute et enregistrez-vous.", en: "Read a short paragraph containing accents, vowel combinations, nasal spellings and final consonants. Mark the patterns you recognise, then read it aloud and record yourself." },

  // 1.3 — Say Hello & Goodbye Like a Local
  t1_3_obj: { fr: "À la fin de cette leçon, vous pouvez saluer quelqu'un, demander comment il va, vous présenter et dire au revoir poliment.", en: "By the end of this lesson, you can greet someone, ask how they are, introduce yourself, and say goodbye politely." },
  t1_3_hook: { fr: "Quand ces sons commencent à devenir familiers, vous êtes prêt(e) pour votre premier vrai échange en français : dire bonjour, être poli(e), et partir sur une bonne impression.", en: "Once these sounds start to feel familiar, you are ready for your first real French exchange: saying hello, being polite, and leaving a good impression." },
  t1_3_expl: { fr: "Le français utilise deux façons courantes de dire “you” : tu pour les situations familières, et vous pour les situations formelles, respectueuses ou au pluriel. Dans le doute, utilisez vous. Dites bonjour pendant la journée, bonsoir le soir, et salut avec des amis ou des personnes de votre âge dans une situation détendue. Bonne nuit se dit quand quelqu'un va dormir, pas comme un au revoir normal le soir. Pour dire d'où vous venez, utilisez je suis + nationalité : je suis ougandais / ougandaise. Les langues sont masculines et sans majuscule : le français, l'anglais.", en: "French uses two common ways of saying “you”: tu for familiar situations and vous for formal, respectful, or plural situations. When in doubt, use vous. Use bonjour during the day, bonsoir in the evening, and salut with friends or people your age in relaxed situations. Bonne nuit means “good night” when someone is going to sleep, not a normal evening goodbye. To say where you are from, use je suis + nationality: je suis ougandais / ougandaise. Languages are masculine and not capitalised: le français, l'anglais." },
  t1_3_ex1: { fr: "Bonjour ! Comment allez-vous ? / Comment vas-tu ?", en: "Bonjour! Comment allez-vous? / Comment vas-tu? — Hello! How are you?" },
  t1_3_ex2: { fr: "Très bien, merci, et vous ? / Pas mal, merci, et toi ? / Comme ci, comme ça.", en: "Très bien, merci, et vous? / Pas mal, merci, et toi? / Comme ci, comme ça. — Very well / Not bad / So-so." },
  t1_3_ex3: { fr: "Je suis ougandais(e). Il est canadien, elle est canadienne.", en: "Je suis ougandais(e). Il est canadien, elle est canadienne. — I am Ugandan. He is Canadian; she is Canadian." },
  t1_3_ex4: { fr: "l'anglais, le français, l'espagnol", en: "l'anglais, le français, l'espagnol — English, French, Spanish" },
  t1_3_ex5: { fr: "Enchanté(e). Merci beaucoup. De rien.", en: "Enchanté(e). Merci beaucoup. De rien. — Nice to meet you. Thank you very much. You're welcome." },
  t1_3_ex6: { fr: "Au revoir. À bientôt. Bonne nuit.", en: "Au revoir. À bientôt. Bonne nuit. — Goodbye. See you soon. Good night." },
  t1_3_exercise: { fr: "Enquête sur une conversation : un dialogue contient des expressions mal adaptées à la situation. Repérez-les et remplacez-les. Remettez ensuite les répliques mélangées dans l'ordre et justifiez le choix entre tu et vous.", en: "Conversation investigation: a dialogue contains expressions that do not fit the situation. Identify and replace them. Then put the mixed-up lines in order and justify the choice between tu and vous." },
  t1_3_tryit: { fr: "Défi de rencontre : construisez un échange naturel entre deux personnes qui se rencontrent pour la première fois. Saluez, demandez comment va l'autre personne, présentez-vous, échangez une formule de politesse et prenez congé.", en: "First-meeting challenge: build a natural exchange between two people meeting for the first time. Greet, ask how the other person is, introduce yourself, exchange a polite expression and say goodbye." },

  // 1.4 — Giving Simple Commands
  t1_4_obj: { fr: "À la fin de cette leçon, vous pouvez comprendre et donner quelques instructions simples en français.", en: "By the end of this lesson, you can understand and give a few simple instructions in French." },
  t1_4_hook: { fr: "Après les salutations, vous allez entendre beaucoup de petites instructions : écoutez, répétez, regardez. Elles rendent une classe de français vivante.", en: "After greetings, you will hear many short instructions: listen, repeat, look. They make a French class come alive." },
  t1_4_expl: { fr: "L'impératif sert à donner une instruction courte. Il y a trois formes utiles : écoute pour une personne que vous tutoyez, écoutez pour une personne en vous ou plusieurs personnes, et écoutons pour dire “let's listen”. Pour les verbes en -er, la forme avec tu perd souvent le s : tu écoutes → écoute ! Pour dire non, placez ne avant et pas après : Ne t'inquiète pas.", en: "The imperative is used to give a short instruction. There are three useful forms: écoute for one person you use tu with, écoutez for vous or several people, and écoutons for “let's listen”. For -er verbs, the tu form usually drops the s: tu écoutes → écoute! To make it negative, put ne before and pas after: Ne t'inquiète pas." },
  t1_4_ex1: { fr: "Écoute ! Écoutez ! Écoutons !", en: "Écoute! Écoutez! Écoutons! — Listen! / Listen! / Let's listen!" },
  t1_4_ex2: { fr: "Regarde ! Regardez !", en: "Regarde! Regardez! — Look!" },
  t1_4_ex3: { fr: "Répète ! Répétez !", en: "Répète! Répétez! — Repeat!" },
  t1_4_ex4: { fr: "Viens avec moi ! Venez avec moi !", en: "Viens avec moi! Venez avec moi! — Come with me!" },
  t1_4_ex5: { fr: "Ne t'inquiète pas.", en: "Ne t'inquiète pas. — Don't worry." },
  t1_4_ex6: { fr: "Amusons-nous bien !", en: "Amusons-nous bien! — Let's have fun!" },
  t1_4_exercise: { fr: "Transformez en instruction familière : 1) Tu regardes le tableau. 2) Tu répètes la phrase. 3) Tu écoutes le dialogue. Puis dites les trois phrases à voix haute.", en: "Transform into a familiar instruction: 1) Tu regardes le tableau. 2) Tu répètes la phrase. 3) Tu écoutes le dialogue. Then say the three sentences aloud." },
  t1_4_tryit: { fr: "Situation pratique : vous aidez un nouvel apprenant en classe de français. Donnez-lui trois instructions simples. Par exemple : Écoute. Répète. Regarde le tableau. Dites-les, ne les écrivez pas seulement.", en: "Practical situation: you are helping a new learner in French class. Give them three simple instructions. For example: Écoute. Répète. Regarde le tableau. Say them; do not only write them." },

  // 1.5 — Yes, No, and Everything In Between
  t1_5_obj: { fr: "À la fin de cette leçon, vous pouvez répondre à des questions simples avec oui, non et si correctement.", en: "By the end of this lesson, you can answer simple questions using oui, non, and si correctly." },
  t1_5_hook: { fr: "Vous avez des sons, des salutations et des instructions. Dernière étape de ce track : répondre simplement, même quand la question est négative.", en: "You have sounds, greetings, and instructions. The final step in this track: answer simply, even when the question is negative." },
  t1_5_expl: { fr: "Pour poser une question simple à l'oral, vous pouvez garder la phrase et monter la voix à la fin : Tu parles français ? Pour dire non, mettez ne avant le verbe et pas après : Je ne parle pas français. Répondez oui à une question positive : Tu parles français ? Oui. Mais si la question est négative et que vous voulez dire “yes, actually”, utilisez si : Tu ne parles pas français ? Si, je parle français !", en: "To ask a simple spoken question, you can keep the sentence and raise your voice at the end: Tu parles français? To say no, put ne before the verb and pas after it: Je ne parle pas français. Answer oui to a positive question: Tu parles français? Oui. But if the question is negative and you mean “yes, actually”, use si: Tu ne parles pas français? Si, je parle français!" },
  t1_5_ex1: { fr: "Tu parles français ? Oui, je parle français. Non, je ne parle pas français.", en: "Tu parles français? Oui, je parle français. Non, je ne parle pas français. — Do you speak French? Yes / No." },
  t1_5_ex2: { fr: "Tu ne parles pas français ? Si, je parle français !", en: "Tu ne parles pas français? Si, je parle français! — Don't you speak French? Yes, I do!" },
  t1_5_ex3: { fr: "Tu viens ce soir ?", en: "Tu viens ce soir? — Are you coming tonight?" },
  t1_5_ex4: { fr: "Je ne comprends pas.", en: "Je ne comprends pas. — I don't understand." },
  t1_5_ex5: { fr: "Ce n'est pas grave.", en: "Ce n'est pas grave. — It's not a problem." },
  t1_5_ex6: { fr: "Il n'y a pas de problème.", en: "Il n'y a pas de problème. — There is no problem." },
  t1_5_exercise: { fr: "Analysez chaque question positive ou négative, puis choisissez entre oui, non et si. Repérez deux réponses qui contredisent la question et corrigez-les. Terminez en rédigeant un mini-dialogue avec une question négative et une réponse qui la contredit.", en: "Analyse each positive or negative question, then choose between oui, non and si. Identify two answers that contradict the question and correct them. Finish by writing a mini-dialogue with a negative question and a response that contradicts it." },
  t1_5_tryit: { fr: "Défi final : répondez à une série de questions positives et négatives sans liste de réponses préparées. Justifiez les cas où vous choisissez si plutôt que oui.", en: "Final challenge: answer a series of positive and negative questions without a prepared answer list. Justify the cases where you choose si rather than oui." },

  // ================= TRACK 2 =================
  t2_hero_eyebrow: { fr: "Track 2 · 8 leçons", en: "Track 2 · 8 lessons" },
  t2_hero_title: { fr: "Core Grammar", en: "Core Grammar" },
  t2_hero_desc: { fr: "Les bases essentielles du niveau A1 : noms et articles, être et avoir, présent, nombres, dates, heure, verbes utiles et situations de la vie quotidienne.", en: "The essential A1 foundations: nouns and articles, être and avoir, present tense, numbers, dates, time, useful verbs, and everyday situations." },
  t1_1_vowels_title: { fr: "Les cinq lettres voyelles", en: "The five vowel letters" },
  t1_1_vowels_text: { fr: "Le français utilise A, E, I, O et U. Leurs noms français diffèrent de l'anglais, et le nom d'une lettre n'est pas toujours le son qu'elle représente dans un mot.", en: "French uses A, E, I, O and U. Their French letter names differ from English, and a letter's name is not always the sound it represents inside a word." },
  t1_1_vowels_note: { fr: "Pour épeler, dites le nom français de chaque lettre. Pour lire, prononcez la voyelle selon le modèle d'écriture et le mot.", en: "When spelling, say the French name of each letter. When reading, pronounce the vowel according to its spelling pattern and the word." },
  t1_2_accents_title: { fr: "Les accents et les signes particuliers", en: "Accents and special marks" },
  t1_2_accents_text: { fr: "Les accents et la cédille peuvent guider la prononciation, distinguer des mots ou indiquer que des voyelles se prononcent séparément.", en: "Accent marks and the cedilla can guide pronunciation, distinguish words or show that vowels are pronounced separately." },
  t1_2_acute: { fr: "Accent aigu", en: "Acute accent" },
  t1_2_acute_note: { fr: "Son e fermé.", en: "Closed e sound." },
  t1_2_grave: { fr: "Accent grave", en: "Grave accent" },
  t1_2_grave_note: { fr: "Son e plus ouvert.", en: "More open e sound." },
  t1_2_circ: { fr: "Accent circonflexe", en: "Circumflex" },
  t1_2_circ_note: { fr: "Marque souvent une ancienne graphie ; la prononciation dépend du mot.", en: "Often marks historical spelling; pronunciation depends on the word." },
  t1_2_trema: { fr: "Tréma", en: "Diaeresis" },
  t1_2_trema_note: { fr: "Indique que la voyelle se prononce séparément.", en: "Shows that the vowel is pronounced separately." },
  t1_2_cedilla: { fr: "Cédille", en: "Cedilla" },
  t1_2_cedilla_note: { fr: "Le ç se prononce comme s devant a, o ou u.", en: "Makes c sound like s before a, o or u." },
  t1_2_word_pairs: { fr: "Les accents distinguent parfois des mots : a / à · ou / où · des / dès · sur / sûr.", en: "Accents sometimes distinguish words: a / à · ou / où · des / dès · sur / sûr." },
  t1_2_combinations_title: { fr: "Les combinaisons de voyelles courantes", en: "Common vowel combinations" },
  t1_2_combinations_text: { fr: "Ces groupes de lettres travaillent souvent ensemble pour représenter un son.", en: "These letter groups often work together to represent one sound." },
  t1_2_pattern: { fr: "Graphie", en: "Pattern" },
  t1_2_examples: { fr: "Exemples", en: "Examples" },
  t1_2_nasal_title: { fr: "Les graphies des voyelles nasales", en: "Nasal vowel spelling patterns" },
  t1_2_nasal_text: { fr: "Reconnaissez ces groupes de lettres dans les mots français courants.", en: "Recognise these spelling groups in common French words." },
  t1_2_nasal_note: { fr: "Quand n ou m est suivi d'une autre voyelle, il peut se prononcer séparément : bon / bonne, un / une. La prononciation de un varie selon les locuteurs.", en: "When n or m is followed by another vowel, it may be pronounced separately: bon / bonne, un / une. The pronunciation of un varies among French speakers." },
  t1_2_consonants_title: { fr: "Les modèles consonantiques utiles", en: "Useful consonant patterns" },
  t1_2_consonants_text: { fr: "Observez comment les consonnes peuvent changer de son selon les lettres qui les entourent.", en: "Notice how consonants can change their sound according to the letters around them." },
  t1_2_silent_title: { fr: "Les lettres muettes et les enchaînements", en: "Silent letters and connected speech" },
  t1_2_silent_text: { fr: "De nombreuses consonnes finales sont muettes, mais certaines deviennent audibles dans la parole liée.", en: "Many final consonants are silent, but some become audible in connected speech." },
  t1_2_liaison_note: { fr: "Le h ne se prononce pas. Certains mots commençant par h permettent la liaison ; d'autres l'empêchent.", en: "The h is not pronounced. Some words beginning with h allow liaison; others block it." },
  t1_1_vowels_title: { fr: "Les cinq lettres voyelles", en: "The five vowel letters" },
  t1_1_vowels_text: { fr: "Le français utilise A, E, I, O et U. Leurs noms français diffèrent de l'anglais, et le nom d'une lettre n'est pas toujours le son qu'elle représente dans un mot.", en: "French uses A, E, I, O and U. Their French letter names differ from English, and a letter's name is not always the sound it represents inside a word." },
  t1_1_vowels_note: { fr: "Pour épeler, dites le nom français de chaque lettre. Pour lire, prononcez la voyelle selon le modèle d'écriture et le mot.", en: "When spelling, say the French name of each letter. When reading, pronounce the vowel according to its spelling pattern and the word." },
  t1_2_accents_title: { fr: "Les accents et les signes particuliers", en: "Accents and special marks" },
  t1_2_accents_text: { fr: "Les accents et la cédille peuvent guider la prononciation, distinguer des mots ou indiquer que des voyelles se prononcent séparément.", en: "Accent marks and the cedilla can guide pronunciation, distinguish words or show that vowels are pronounced separately." },
  t1_2_acute: { fr: "Accent aigu", en: "Acute accent" },
  t1_2_acute_note: { fr: "Son e fermé.", en: "Closed e sound." },
  t1_2_grave: { fr: "Accent grave", en: "Grave accent" },
  t1_2_grave_note: { fr: "Son e plus ouvert.", en: "More open e sound." },
  t1_2_circ: { fr: "Accent circonflexe", en: "Circumflex" },
  t1_2_circ_note: { fr: "Marque souvent une ancienne graphie ; la prononciation dépend du mot.", en: "Often marks historical spelling; pronunciation depends on the word." },
  t1_2_trema: { fr: "Tréma", en: "Diaeresis" },
  t1_2_trema_note: { fr: "Indique que la voyelle se prononce séparément.", en: "Shows that the vowel is pronounced separately." },
  t1_2_cedilla: { fr: "Cédille", en: "Cedilla" },
  t1_2_cedilla_note: { fr: "Le ç se prononce comme s devant a, o ou u.", en: "Makes c sound like s before a, o or u." },
  t1_2_word_pairs: { fr: "Les accents distinguent parfois des mots : a / à · ou / où · des / dès · sur / sûr.", en: "Accents sometimes distinguish words: a / à · ou / où · des / dès · sur / sûr." },
  t1_2_combinations_title: { fr: "Les combinaisons de voyelles courantes", en: "Common vowel combinations" },
  t1_2_combinations_text: { fr: "Ces groupes de lettres travaillent souvent ensemble pour représenter un son.", en: "These letter groups often work together to represent one sound." },
  t1_2_pattern: { fr: "Graphie", en: "Pattern" },
  t1_2_examples: { fr: "Exemples", en: "Examples" },
  t1_2_nasal_title: { fr: "Les graphies des voyelles nasales", en: "Nasal vowel spelling patterns" },
  t1_2_nasal_text: { fr: "Reconnaissez ces groupes de lettres dans les mots français courants.", en: "Recognise these spelling groups in common French words." },
  t1_2_nasal_note: { fr: "Quand n ou m est suivi d'une autre voyelle, il peut se prononcer séparément : bon / bonne, un / une. La prononciation de un varie selon les locuteurs.", en: "When n or m is followed by another vowel, it may be pronounced separately: bon / bonne, un / une. The pronunciation of un varies among French speakers." },
  t1_2_consonants_title: { fr: "Les modèles consonantiques utiles", en: "Useful consonant patterns" },
  t1_2_consonants_text: { fr: "Observez comment les consonnes peuvent changer de son selon les lettres qui les entourent.", en: "Notice how consonants can change their sound according to the letters around them." },
  t1_2_silent_title: { fr: "Les lettres muettes et les enchaînements", en: "Silent letters and connected speech" },
  t1_2_silent_text: { fr: "De nombreuses consonnes finales sont muettes, mais certaines deviennent audibles dans la parole liée.", en: "Many final consonants are silent, but some become audible in connected speech." },
  t1_2_liaison_note: { fr: "Le h ne se prononce pas. Certains mots commençant par h permettent la liaison ; d'autres l'empêchent.", en: "The h is not pronounced. Some words beginning with h allow liaison; others block it." },
  t1_3_phrasebank_title: { fr: "Les expressions essentielles pour vos premières conversations", en: "Essential phrases for your first conversations" },
  t1_3_greetings: { fr: "Saluer", en: "Greetings" },
  t1_3_wellbeing: { fr: "Demander comment ça va", en: "Asking how someone is" },
  t1_3_replies: { fr: "Répondre", en: "Responding" },
  t1_3_introductions: { fr: "Se présenter", en: "Introducing yourself" },
  t1_3_polite: { fr: "Expressions de politesse", en: "Polite expressions" },
  t1_3_goodbyes: { fr: "Prendre congé", en: "Goodbyes" },
  t1_3_survival: { fr: "Expressions utiles pour se débrouiller", en: "Useful survival phrases" },
  t1_3_phrase_note: { fr: "Utilisez Comment allez-vous ? pour une question polie ou plurielle et Comment vas-tu ? avec une personne que vous tutoyez. Bonne nuit s'emploie lorsqu'une personne va dormir.", en: "Use Comment allez-vous ? for a polite or plural question and Comment vas-tu ? with someone you address informally. Bonne nuit is used when someone is going to sleep." },
  t1_4_title: { fr: "1.4 Comprendre le français au quotidien", en: "1.4 Understanding Everyday French" },
  t1_4_heading: { fr: "Comprendre le français au quotidien", en: "Understanding Everyday French" },
  t1_4_obj: { fr: "Reconnaître les questions courantes et utiliser des expressions simples pour poursuivre un échange.", en: "Recognise common questions and use simple expressions to keep an interaction going." },
  t1_4_hook: { fr: "Quelques mots interrogatifs et expressions utiles vous aident à participer à vos premiers échanges en français.", en: "A few useful question words and expressions can help you take part in your first French interactions." },
  t1_4_questions_title: { fr: "Les mots interrogatifs courants", en: "Common question words" },
  t1_4_questions_text: { fr: "Reconnaissez ces mots lorsque quelqu'un vous demande une information.", en: "Recognise these words when someone asks you for information." },
  t1_4_classroom_title: { fr: "Les expressions utiles en classe", en: "Useful classroom expressions" },
  t1_4_classroom_text: { fr: "Utilisez ces expressions lorsque vous avez besoin d'aide ou souhaitez participer à un cours.", en: "Use these expressions when you need help or want to take part in a lesson." },
  t1_4_reactions_title: { fr: "Les réactions dans une conversation", en: "Simple conversational reactions" },
  t1_4_reactions_text: { fr: "Ces expressions courtes vous aident à réagir naturellement.", en: "These short expressions help you react naturally." },
  t1_4_exercise: { fr: "Un visiteur vous pose trois questions, mais vous ne comprenez pas l'une d'elles. Identifiez le mot interrogatif, choisissez la meilleure expression pour demander une clarification et reconstituez un échange naturel. Expliquez pourquoi les autres réponses ne conviennent pas.", en: "A visitor asks three questions, but you do not understand one. Identify the question word, choose the best expression to ask for clarification, and reconstruct a natural exchange. Explain why the other responses do not fit." },
  t1_4_tryit: { fr: "Jeu de rôle : vous participez à votre premier cours de français. Posez une question, dites que vous ne comprenez pas, demandez de répéter et répondez lorsque le professeur vérifie si vous êtes prêt(e).", en: "Role-play your first French class: ask a question, say that you do not understand, request repetition and respond when the teacher checks whether you are ready." },  t2_1_quick_title: { fr: "À retenir", en: "Remember" },
  t2_1_quick_text: { fr: "C'est présente ou identifie une chose au singulier : C'est un livre. Ce sont présente plusieurs choses : Ce sont des livres. Il y a signifie « there is / there are » : Il y a un livre sur la table. Pour montrer, utilisez ce (ce livre), cet (cet ami), cette (cette table), ces (ces livres).", en: "C'est introduces or identifies one thing: C'est un livre. Ce sont introduces several things: Ce sont des livres. Il y a means “there is / there are”: Il y a un livre sur la table. To point things out, use ce (ce livre), cet (cet ami), cette (cette table), and ces (ces livres)." },
  t2_1_agreement_title: { fr: "Accord simple des adjectifs", en: "Basic adjective agreement" },
  t2_1_form: { fr: "Forme", en: "Form" },
  t2_1_example: { fr: "Exemple", en: "Example" },
  t2_2_etre_table_title: { fr: "Être au présent", en: "Être in the present tense" },
  t2_2_avoir_table_title: { fr: "Avoir au présent", en: "Avoir in the present tense" },
  t2_2_avoir_expr_title: { fr: "Expressions courantes avec avoir", en: "Common expressions with avoir" },
  t2_3_spelling_title: { fr: "Quelques verbes en -er avec un changement d'orthographe", en: "Some -er verbs with spelling changes" },
  t2_3_spelling_note: { fr: "Le changement sert à garder le bon son ou suit le modèle du verbe. Apprenez ces formes fréquentes comme des exemples ; les autres formes suivent généralement les terminaisons habituelles du présent.", en: "The spelling change preserves the sound or follows the verb's spelling pattern. Learn these common forms as examples; the other forms generally use the usual present-tense endings." },
  t2_3_frequency_title: { fr: "Adverbes de fréquence", en: "Frequency adverbs" },
  t2_4_phone_title: { fr: "Les numéros de téléphone et la date de naissance", en: "Telephone numbers and date of birth" },
  t2_4_phone_note: { fr: "En français, on lit généralement un numéro de téléphone chiffre par chiffre, souvent en groupes de deux.", en: "In French, telephone numbers are generally read digit by digit, often in pairs." },
  t2_5_ir_table_title: { fr: "Modèle : finir (-ir régulier)", en: "Model: finir (regular -ir)" },
  t2_5_re_table_title: { fr: "Modèle : vendre (-re régulier)", en: "Model: vendre (regular -re)" },
  t2_7_contract_title: { fr: "Les articles contractés", en: "Contracted articles" },
  t2_7_place_title: { fr: "Prépositions de lieu", en: "Prepositions of place" },
  t2_7_transport_title: { fr: "Les moyens de transport", en: "Means of transport" },
  t2_7_origin_note: { fr: "Aller à indique une destination : Je vais à Kampala. Venir de indique l'origine : Je viens de Kampala. Venir à peut indiquer le lieu où l'on arrive : Tu viens à Kampala demain ?", en: "Aller à indicates a destination: Je vais à Kampala. Venir de indicates origin: Je viens de Kampala. Venir à can indicate the place someone is coming to: Tu viens à Kampala demain ?" },

  t2_1_title: { fr: "Nommer les choses : noms et articles", en: "Naming Things: Nouns and Articles" },
  t2_1_obj: { fr: "nommer des objets réels avec le bon article : le, la, l', les, un, une, des.", en: "name real objects with the right article: le, la, l', les, un, une, des." },
  t2_1_hook: { fr: "Après les premiers sons et échanges, vous avez besoin d'un réflexe simple : en français, chaque nom arrive presque toujours avec un petit mot devant lui.", en: "After your first sounds and exchanges, you need one simple reflex: in French, each noun almost always comes with a little word in front of it." },
  t2_1_expl: { fr: "Un nom français est masculin ou féminin. Le genre grammatical fait partie du nom : apprenez toujours le nom avec son article (un livre, une table). Pour les personnes, la forme peut aussi changer selon le genre : un étudiant / une étudiante. Les adjectifs s'accordent généralement avec le nom : un petit sac, une petite table, des petits sacs, des petites tables. Utilisez le, la, l' ou les pour parler de quelque chose de précis, et un, une ou des pour présenter quelque chose. Devant une voyelle ou un h muet, le et la deviennent l' : l'ami, l'hôtel. Au pluriel, le ou la devient les, et un ou une devient des.", en: "A French noun is masculine or feminine. Grammatical gender is part of the noun: always learn the noun with its article (un livre, une table). For people, the form can also change according to gender: un étudiant / une étudiante. Adjectives generally agree with the noun: un petit sac, une petite table, des petits sacs, des petites tables. Use le, la, l', or les for something specific, and un, une, or des to introduce something. Before a vowel or silent h, le and la become l': l'ami, l'hôtel. In the plural, le or la becomes les, and un or une becomes des." },
  t2_1_ex1: { fr: "le stylo / un stylo", en: "le stylo / un stylo — the/a pen" },
  t2_1_ex2: { fr: "la fenêtre / une fenêtre", en: "la fenêtre / une fenêtre — the/a window" },
  t2_1_ex3: { fr: "Un livre est sur la table.", en: "Un livre est sur la table. — A book is on the table." },
  t2_1_ex4: { fr: "l'ami / l'hôtel", en: "l'ami / l'hôtel — the friend / the hotel" },
  t2_1_ex5: { fr: "les livres / des tables", en: "les livres / des tables — the books / some tables" },
  t2_1_exercise: { fr: "Reconnaître puis compléter : choisissez le bon article pour chaque objet — ___ téléphone, ___ table, ___ livre, ___ fenêtre, ___ étudiant. Ensuite, mettez deux mots au pluriel avec les ou des.", en: "Recognise, then complete: choose the right article for each object — ___ téléphone, ___ table, ___ livre, ___ fenêtre, ___ étudiant. Then put two words in the plural with les or des." },
  t2_1_tryit: { fr: "Regardez autour de vous. Choisissez cinq objets réels et dites-les à voix haute avec un article : le stylo, la fenêtre, un livre. Si vous êtes en classe, montrez l'objet pendant que vous le dites.", en: "Look around you. Choose five real objects and say them aloud with an article: le stylo, la fenêtre, un livre. If you are in class, point to the object as you say it." },

  t2_2_title: { fr: "« Je suis », « J'ai »", en: "“Je suis,” “J'ai”" },
  t2_2_obj: { fr: "vous présenter avec être et avoir : identité, âge, sensations et possessions.", en: "introduce yourself with être and avoir: identity, age, feelings, and possessions." },
  t2_2_hook: { fr: "Vous savez déjà nommer des choses. Maintenant, utilisez deux verbes essentiels pour parler de vous et des personnes autour de vous.", en: "You can already name things. Now use two essential verbs to talk about yourself and the people around you." },
  t2_2_expl: { fr: "Être signifie « to be » : il sert à dire qui vous êtes, comment vous êtes ou où vous êtes. Avoir signifie « to have », mais il sert aussi à exprimer l'âge et certaines sensations : j'ai vingt ans, j'ai faim. Pour la négation de base, placez ne avant le verbe et pas après : je ne suis pas, je n'ai pas. Devant une voyelle, ne devient n'.", en: "Être means “to be”: it says who you are, how you are, or where you are. Avoir means “to have”, but it is also used for age and some physical feelings: j'ai vingt ans, j'ai faim. For basic negation, put ne before the verb and pas after it: je ne suis pas, je n'ai pas. Before a vowel, ne becomes n'." },
  t2_2_ex1: { fr: "Je suis étudiant.", en: "Je suis étudiant. — I am a student." },
  t2_2_ex2: { fr: "J'ai vingt ans.", en: "J'ai vingt ans. — I am twenty years old." },
  t2_2_ex3: { fr: "Je suis fatigué.", en: "Je suis fatigué. — I am tired." },
  t2_2_ex4: { fr: "J'ai un téléphone.", en: "J'ai un téléphone. — I have a phone." },
  t2_2_ex5: { fr: "Je ne suis pas professeur. Je n'ai pas de voiture.", en: "Je ne suis pas professeur. Je n'ai pas de voiture. — I am not a teacher. I don't have a car." },
  t2_2_exercise: { fr: "Complétez avec la bonne forme de être ou avoir : (1) Je ___ étudiant. (2) Tu ___ vingt ans ? (3) Nous ___ en classe. (4) Elle ___ un sac. Puis lisez les phrases à voix haute.", en: "Complete with the right form of être or avoir: (1) Je ___ étudiant. (2) Tu ___ vingt ans? (3) Nous ___ en classe. (4) Elle ___ un sac. Then read the sentences aloud." },
  t2_2_tryit: { fr: "Présentez-vous en quatre phrases : nom ou rôle, âge, une sensation aujourd'hui, et une chose que vous avez. Exemple : Je suis étudiant. J'ai vingt ans. Je suis content. J'ai un cahier.", en: "Introduce yourself in four sentences: name or role, age, one feeling today, and one thing you have. Example: Je suis étudiant. J'ai vingt ans. Je suis content. J'ai un cahier." },

  t2_3_title: { fr: "Parler du présent : les bases", en: "Talking About Now: The Basics" },
  t2_3_obj: { fr: "dire ce que vous faites maintenant ou régulièrement avec les verbes réguliers en -er.", en: "say what you do now or regularly with regular -er verbs." },
  t2_3_hook: { fr: "Vous pouvez déjà dire qui vous êtes. Ajoutons maintenant les actions simples de la vie quotidienne : parler, étudier, travailler, aimer.", en: "You can already say who you are. Now add simple daily actions: parler, étudier, travailler, aimer." },
  t2_3_expl: { fr: "Pour un verbe régulier en -er, retirez -er et ajoutez la terminaison qui correspond au sujet : je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. Beaucoup de terminaisons ne s'entendent pas à l'oral : écoutez surtout le sujet et le contexte.", en: "For a regular -er verb, remove -er and add the ending that matches the subject: je parle, tu parles, il parle, nous parlons, vous parlez, ils parlent. Many endings are not heard in speech, so listen especially for the subject and context." },
  t2_3_ex1: { fr: "parler → je parle, tu parles, il/elle parle, nous parlons, vous parlez, ils/elles parlent", en: "parler → je parle, tu parles, il/elle parle, nous parlons, vous parlez, ils/elles parlent" },
  t2_3_ex2: { fr: "Je parle français.", en: "Je parle français. — I speak French." },
  t2_3_ex3: { fr: "J'étudie à l'université.", en: "J'étudie à l'université. — I study at university." },
  t2_3_ex4: { fr: "Je travaille le lundi.", en: "Je travaille le lundi. — I work on Mondays." },
  t2_3_ex5: { fr: "J'aime le sport.", en: "J'aime le sport. — I like sport." },
  t2_3_exercise: { fr: "Complétez les formes de manger : je ___, tu ___, nous ___, vous ___. Ensuite, dites trois phrases vraies avec aimer, étudier ou travailler.", en: "Complete the forms of manger: je ___, tu ___, nous ___, vous ___. Then say three true sentences with aimer, étudier, or travailler." },
  t2_3_tryit: { fr: "Décrivez votre semaine en trois phrases simples. Utilisez au moins un jour : Je travaille lundi. J'étudie mardi. Je joue samedi.", en: "Describe your week in three simple sentences. Use at least one day: Je travaille lundi. J'étudie mardi. Je joue samedi." },
  t2_4_title: { fr: "Nombres, dates et heure", en: "Numbers, Dates, and Time" },
  t2_4_obj: { fr: "utiliser les nombres pour dire l'âge, un prix, une date, un jour et une heure.", en: "use numbers to say your age, a price, a date, a day, and a time." },
  t2_4_hook: { fr: "Vous connaissez déjà quelques phrases. Les nombres les rendent utiles dans la vraie vie : âge, cours, transport, rendez-vous, anniversaires et achats.", en: "You already know a few sentences. Numbers make them useful in real life: age, classes, transport, appointments, birthdays, and shopping." },
  t2_4_numbers_title: { fr: "Les nombres", en: "Numbers" },
  t2_4_numbers_expl: { fr: "Commencez petit : maîtrisez 0–20, puis les dizaines utiles. Pour 21, 31, 41, 51 et 61, on ajoute et un : vingt et un. Pour 70, pensez soixante-dix ; pour 80, quatre-vingts ; pour 90, quatre-vingt-dix.", en: "Start small: master 0–20, then the useful tens. For 21, 31, 41, 51, and 61, add et un: vingt et un. For 70, think soixante-dix; for 80, quatre-vingts; for 90, quatre-vingt-dix." },
  t2_4_ex1: { fr: "0–10 : zéro, un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix", en: "0–10 : zéro, un, deux, trois, quatre, cinq, six, sept, huit, neuf, dix" },
  t2_4_ex2: { fr: "11–20 : onze, douze, treize, quatorze, quinze, seize, dix-sept, dix-huit, dix-neuf, vingt", en: "11–20 : onze, douze, treize, quatorze, quinze, seize, dix-sept, dix-huit, dix-neuf, vingt" },
  t2_4_ex3: { fr: "30–100 : trente, quarante, cinquante, soixante, soixante-dix, quatre-vingts, quatre-vingt-dix, cent", en: "30–100 : trente, quarante, cinquante, soixante, soixante-dix, quatre-vingts, quatre-vingt-dix, cent" },
  t2_4_ex4: { fr: "J'ai vingt ans. Il y a trois étudiants. Ça coûte vingt mille francs.", en: "J'ai vingt ans. Il y a trois étudiants. Ça coûte vingt mille francs." },
  t2_4_ord_title: { fr: "Les nombres ordinaux", en: "Ordinal numbers" },
  t2_4_ord_expl: { fr: "Un nombre cardinal donne une quantité : trois livres. Un nombre ordinal donne une position : le troisième livre.", en: "A cardinal number gives a quantity: trois livres. An ordinal number gives a position: le troisième livre." },
  t2_4_ex5: { fr: "premier / première, deuxième, troisième, quatrième, cinquième", en: "premier / première, deuxième, troisième, quatrième, cinquième" },
  t2_4_ex6: { fr: "C'est mon troisième livre.", en: "C'est mon troisième livre." },
  t2_4_days_title: { fr: "Les jours de la semaine", en: "Days of the week" },
  t2_4_ex7: { fr: "lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche", en: "lundi, mardi, mercredi, jeudi, vendredi, samedi, dimanche" },
  t2_4_ex8: { fr: "Nous avons cours mardi. Je joue au hockey samedi.", en: "Nous avons cours mardi. Je joue au hockey samedi." },
  t2_4_months_title: { fr: "Les mois", en: "Months" },
  t2_4_months_expl: { fr: "Avec un mois, utilisez souvent en : en juin, en août, en septembre.", en: "With a month, often use en: en juin, en août, en septembre." },
  t2_4_ex9: { fr: "janvier, février, mars, avril, mai, juin", en: "janvier, février, mars, avril, mai, juin" },
  t2_4_ex10: { fr: "juillet, août, septembre, octobre, novembre, décembre", en: "juillet, août, septembre, octobre, novembre, décembre" },
  t2_4_ex11: { fr: "Je suis né en juin. Les cours commencent en septembre.", en: "Je suis né en juin. Les cours commencent en septembre." },
  t2_4_seasons_title: { fr: "Les saisons", en: "Seasons" },
  t2_4_ex12: { fr: "le printemps, l'été, l'automne, l'hiver", en: "le printemps, l'été, l'automne, l'hiver" },
  t2_4_ex13: { fr: "J'aime l'été. En hiver, il fait froid. Au printemps, il fait beau.", en: "J'aime l'été. En hiver, il fait froid. Au printemps, il fait beau." },
  t2_4_dates_title: { fr: "Dire la date", en: "Saying the date" },
  t2_4_dates_expl: { fr: "La structure naturelle est le + nombre + mois : le 5 mai. Pour le premier jour du mois, dites le premier mai.", en: "The natural structure is le + number + month: le 5 mai. For the first day of a month, say le premier mai." },
  t2_4_ex14: { fr: "Nous sommes le 25 juillet.", en: "Nous sommes le 25 juillet." },
  t2_4_ex15: { fr: "Mon anniversaire est le 10 juin. Le cours est le 3 septembre.", en: "Mon anniversaire est le 10 juin. Le cours est le 3 septembre." },
  t2_4_ex16: { fr: "le premier mai", en: "le premier mai" },
  t2_4_time_title: { fr: "Dire l'heure", en: "Telling time" },
  t2_4_time_expl: { fr: "Demandez : Quelle heure est-il ? Répondez : Il est une heure, deux heures, trois heures. Dans les horaires, 9h00 se lit neuf heures et 14h30 se lit quatorze heures trente. Distinguez midi (12 h), minuit (00 h), le matin, l'après-midi et le soir. Pour demander l'heure d'un rendez-vous, dites : À quelle heure ?", en: "Ask: Quelle heure est-il? Answer: Il est une heure, deux heures, trois heures. In schedules, 9h00 is read neuf heures and 14h30 is read quatorze heures trente. Distinguish midi (12:00), minuit (00:00), le matin, l'après-midi, and le soir. To ask what time an appointment is, say: À quelle heure?" },
  t2_4_ex17: { fr: "Quelle heure est-il ? Il est une heure. Il est deux heures.", en: "Quelle heure est-il ? Il est une heure. Il est deux heures." },
  t2_4_ex18: { fr: "Il est trois heures et demie. Il est quatre heures et quart. Il est cinq heures moins le quart.", en: "Il est trois heures et demie. Il est quatre heures et quart. Il est cinq heures moins le quart." },
  t2_4_ex19: { fr: "Le cours commence à neuf heures. Nous nous retrouvons à dix-huit heures.", en: "Le cours commence à neuf heures. Nous nous retrouvons à dix-huit heures." },
  t2_4_expr_title: { fr: "Expressions de temps", en: "Time expressions" },
  t2_4_ex20: { fr: "aujourd'hui, demain, hier, ce matin, cet après-midi, ce soir, cette semaine, la semaine prochaine", en: "aujourd'hui, demain, hier, ce matin, cet après-midi, ce soir, cette semaine, la semaine prochaine" },
  t2_4_ex21: { fr: "Je vais étudier demain. Nous avons cours ce matin. Je vais sortir ce soir.", en: "Je vais étudier demain. Nous avons cours ce matin. Je vais sortir ce soir." },
  t2_4_exercise: { fr: "Écrivez ces informations en français : 9h00, 14h30, 18h15 ; le 5 mai, le 12 juin, le 25 juillet. Puis dites votre mois de naissance avec en.", en: "Écrivez ces informations en français : 9h00, 14h30, 18h15 ; le 5 mai, le 12 juin, le 25 juillet. Puis dites votre mois de naissance avec en." },
  t2_4_tryit: { fr: "Situation réelle : organisez un rendez-vous. Dites le jour, la date et l'heure : Nous avons cours mardi, le 3 septembre, à neuf heures. Ensuite, donnez une phrase sur demain ou ce soir.", en: "Situation réelle : organisez un rendez-vous. Dites le jour, la date et l'heure : Nous avons cours mardi, le 3 septembre, à neuf heures. Ensuite, donnez une phrase sur demain ou ce soir." },
  t2_5_title: { fr: "Plus de verbes d'action", en: "More Action Verbs" },
  t2_5_obj: { fr: "parler d'actions utiles avec les verbes réguliers en -ir et en -re.", en: "talk about useful actions with regular -ir and -re verbs." },
  t2_5_hook: { fr: "Vous utilisez déjà les verbes en -er. Voici deux nouvelles familles pour dire finir, choisir, vendre, attendre et entendre.", en: "You already use -er verbs. Here are two new families for saying finir, choisir, vendre, attendre, and entendre." },
  t2_5_expl: { fr: "Les verbes réguliers en -ir comme finir ajoutent -is, -is, -it, -issons, -issez, -issent. Les verbes réguliers en -re comme vendre ajoutent -s, -s, rien, -ons, -ez, -ent. Ces modèles s'appliquent aux verbes réguliers présentés ici ; certains verbes fréquents ont des formes différentes et seront étudiés plus tard.", en: "Regular -ir verbs like finir add -is, -is, -it, -issons, -issez, -issent. Regular -re verbs like vendre add -s, -s, nothing, -ons, -ez, -ent. These patterns apply to the regular verbs presented here; some common verbs have different forms and will be studied later." },
  t2_5_ex1: { fr: "finir → je finis, tu finis, il finit, nous finissons, vous finissez, ils finissent", en: "finir → je finis, tu finis, il finit, nous finissons, vous finissez, ils finissent" },
  t2_5_ex2: { fr: "Je choisis un livre pour le cours.", en: "Je choisis un livre pour le cours." },
  t2_5_ex3: { fr: "vendre → je vends, tu vends, il vend, nous vendons, vous vendez, ils vendent", en: "vendre → je vends, tu vends, il vend, nous vendons, vous vendez, ils vendent" },
  t2_5_ex4: { fr: "J'attends le bus à Kampala.", en: "J'attends le bus à Kampala." },
  t2_5_ex5: { fr: "Tu entends la question ?", en: "Tu entends la question ?" },
  t2_5_exercise: { fr: "Complétez les formes de réussir et vendre pour je, nous et ils. Ensuite, utilisez une forme dans une phrase sur quelque chose que vous voulez réussir ou vendre.", en: "Complétez les formes de réussir et vendre pour je, nous et ils. Ensuite, utilisez une forme dans une phrase sur quelque chose que vous voulez réussir ou vendre." },
  t2_5_tryit: { fr: "Créez trois phrases vraies : une avec finir, une avec choisir, une avec attendre ou entendre. Lisez-les à voix haute comme de vraies informations, pas comme une liste.", en: "Créez trois phrases vraies : une avec finir, une avec choisir, une avec attendre ou entendre. Lisez-les à voix haute comme de vraies informations, pas comme une liste." },
  t2_6_title: { fr: "Parler du futur proche", en: "Talking About the Near Future" },
  t2_6_obj: { fr: "dire ce que vous allez faire bientôt avec aller + infinitif.", en: "say what you are going to do soon with aller + infinitive." },
  t2_6_hook: { fr: "Vous connaissez des verbes d'action. Avec aller, vous pouvez maintenant transformer ces actions en projets.", en: "You know action verbs. With aller, you can now turn those actions into plans." },
  t2_6_expl: { fr: "Le futur proche se forme avec aller au présent + un verbe à l'infinitif : je vais étudier. Gardez le deuxième verbe à l'infinitif ; ne le conjuguez pas. C'est très courant à l'oral pour parler de ce soir, demain, ce week-end ou la semaine prochaine.", en: "The near future is formed with present-tense aller + an infinitive: je vais étudier. Keep the second verb in the infinitive; do not conjugate it. This is very common in speech for tonight, tomorrow, this weekend, or next week." },
  t2_6_ex1: { fr: "Je vais étudier.", en: "Je vais étudier." },
  t2_6_ex2: { fr: "Tu vas voyager.", en: "Tu vas voyager." },
  t2_6_ex3: { fr: "Nous allons manger.", en: "Nous allons manger." },
  t2_6_ex4: { fr: "Ils vont arriver demain.", en: "Ils vont arriver demain." },
  t2_6_ex5: { fr: "Je vais aller à Kampala ce week-end.", en: "Je vais aller à Kampala ce week-end." },
  t2_6_exercise: { fr: "Transformez en futur proche : (1) Je mange. (2) Tu voyages. (3) Elle travaille. (4) Nous finissons. Puis ajoutez un moment : ce soir, demain ou ce week-end.", en: "Transformez en futur proche : (1) Je mange. (2) Tu voyages. (3) Elle travaille. (4) Nous finissons. Puis ajoutez un moment : ce soir, demain ou ce week-end." },
  t2_6_tryit: { fr: "Dites à quelqu'un trois choses que vous allez faire ce week-end. Si vous êtes seul(e), enregistrez-vous ou lisez-les à voix haute : Je vais..., Je vais..., Je vais...", en: "Dites à quelqu'un trois choses que vous allez faire ce week-end. Si vous êtes seul(e), enregistrez-vous ou lisez-les à voix haute : Je vais..., Je vais..., Je vais..." },
  t2_7_title: { fr: "Qu'est-ce que tu fais ? (faire & prépositions)", en: "What Are You Doing? (faire & prepositions)" },
  t2_7_obj: { fr: "décrire des activités, des lieux et des déplacements avec faire, à, en, au et de.", en: "describe activities, places, and movement with faire, à, en, au, and de." },
  t2_7_hook: { fr: "Vous pouvez parler de vos projets. Maintenant, précisez l'activité et le lieu : sport, devoirs, pays, ville, origine.", en: "You can talk about your plans. Now be more precise about the activity and the place: sport, homework, country, city, origin." },
  t2_7_expl: { fr: "Faire sert à parler de nombreuses activités : faire du sport, faire ses devoirs, faire la cuisine. Pour les lieux, utilisez à devant une ville (à Kampala), en devant beaucoup de pays féminins ou commençant par une voyelle (en France, en Ouganda), et au devant un pays masculin (au Canada). Pour l'origine, utilisez de ou d' : de Kampala, d'Ouganda. Les formes contractées sont : à + le = au ; à + les = aux ; de + le = du ; de + les = des.", en: "Faire is used to talk about many activities: faire du sport, faire ses devoirs, faire la cuisine. For places, use à before a city (à Kampala), en before many feminine countries or countries beginning with a vowel (en France, en Ouganda), and au before a masculine country (au Canada). For origin, use de or d': de Kampala, d'Ouganda. The contracted forms are: à + le = au; à + les = aux; de + le = du; de + les = des." },
  t2_7_ex1: { fr: "Je fais du sport.", en: "Je fais du sport." },
  t2_7_ex2: { fr: "Je fais mes devoirs ce soir.", en: "Je fais mes devoirs ce soir." },
  t2_7_ex3: { fr: "Je vais à Kampala.", en: "Je vais à Kampala." },
  t2_7_ex4: { fr: "Je vis en Ouganda. Je voyage en France.", en: "Je vis en Ouganda. Je voyage en France." },
  t2_7_ex5: { fr: "Je vais au Canada. Je viens de Kampala.", en: "Je vais au Canada. Je viens de Kampala." },
  t2_7_exercise: { fr: "Complétez : (1) Je ___ du sport. (2) Nous allons ___ Kampala. (3) Elle vit ___ Ouganda. (4) Il va ___ Canada. Puis dites une phrase vraie avec faire et une phrase vraie avec un lieu.", en: "Complétez : (1) Je ___ du sport. (2) Nous allons ___ Kampala. (3) Elle vit ___ Ouganda. (4) Il va ___ Canada. Puis dites une phrase vraie avec faire et une phrase vraie avec un lieu." },
  t2_7_tryit: { fr: "Répondez à la question : Qu'est-ce que tu fais cette semaine ? Donnez trois activités et un lieu. Exemple : Je fais du sport lundi. Je vais à l'université. Je vis en Ouganda.", en: "Répondez à la question : Qu'est-ce que tu fais cette semaine ? Donnez trois activités et un lieu. Exemple : Je fais du sport lundi. Je vais à l'université. Je vis en Ouganda." },
  t2_8_title: { fr: "Comparer les choses", en: "Comparing Things" },
  t2_8_obj: { fr: "comparer des personnes, des lieux et des objets, puis dire à qui ils appartiennent.", en: "compare people, places, and objects, then say who they belong to." },
  t2_8_hook: { fr: "Vous savez décrire avec être. Maintenant, rendez vos descriptions plus précises : plus grand, moins cher, le plus utile, mon livre.", en: "You know how to describe with être. Now make your descriptions more precise: plus grand, moins cher, le plus utile, mon livre." },
  t2_8_expl: { fr: "Pour comparer deux choses, placez plus, moins ou aussi avant l'adjectif, puis que : plus grand que. Pour dire the most ou the least, utilisez le plus, la plus, les plus ou le moins, la moins, les moins. Les possessifs comme mon, ma et mes s'accordent avec l'objet possédé : mon livre, ma maison, mes amis.", en: "To compare two things, put plus, moins, or aussi before the adjective, then que: plus grand que. To say the most or the least, use le plus, la plus, les plus or le moins, la moins, les moins. Possessives like mon, ma, and mes agree with the thing owned: mon livre, ma maison, mes amis." },
  t2_8_ex1: { fr: "Kampala est plus grande que Jinja.", en: "Kampala est plus grande que Jinja." },
  t2_8_ex2: { fr: "Ce livre est moins cher que celui-là.", en: "Ce livre est moins cher que celui-là." },
  t2_8_ex3: { fr: "Ce téléphone est le plus utile.", en: "Ce téléphone est le plus utile." },
  t2_8_ex4: { fr: "C'est mon livre. C'est ma maison. Ce sont mes amis.", en: "C'est mon livre. C'est ma maison. Ce sont mes amis." },
  t2_8_ex5: { fr: "Mon sac est plus petit que ta valise.", en: "Mon sac est plus petit que ta valise." },
  t2_8_exercise: { fr: "Complétez avec plus, moins, le plus, mon, ma ou mes : (1) Kampala est ___ grande que Jinja. (2) Ce livre est ___ cher. (3) C'est ___ maison. Ensuite, comparez deux objets sur votre table.", en: "Complétez avec plus, moins, le plus, mon, ma ou mes : (1) Kampala est ___ grande que Jinja. (2) Ce livre est ___ cher. (3) C'est ___ maison. Ensuite, comparez deux objets sur votre table." },
  t2_8_tryit: { fr: "Choisissez deux lieux, deux objets ou deux personnes que vous connaissez. Dites trois comparaisons réelles et une phrase de possession. Exemple : Mon téléphone est plus petit que mon ordinateur.", en: "Choisissez deux lieux, deux objets ou deux personnes que vous connaissez. Dites trois comparaisons réelles et une phrase de possession. Exemple : Mon téléphone est plus petit que mon ordinateur." }
};

// ============================================
// LANGUAGE TOGGLE LOGIC
// ============================================
function splitIntoConceptCards(el, text) {
  // Break on sentence boundaries (. ! ?) while keeping the punctuation.
  const sentences = text.match(/[^.!?]+[.!?]+(\s+|$)/g) || [text];
  el.innerHTML = sentences.map((s, i) => `
    <div class="concept-card">
      <span class="concept-num">${i + 1}</span>
      <div><p>${s.trim()}</p></div>
    </div>
  `).join("");
}

function applyLanguage(lang) {
  document.documentElement.setAttribute("data-lang", lang);
  document.documentElement.setAttribute("lang", lang);

  // Page-specific bilingual copy. It keeps lesson French and English support separate.
  document.querySelectorAll("[data-fr][data-en]").forEach((el) => {
    el.textContent = el.getAttribute(`data-${lang}`);
  });

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const entry = translations[key];
    if (!entry || !entry[lang]) return;

    const isExplParagraph = key.endsWith("_expl") && el.tagName === "P" && el.closest(".lesson-body");
    const isStoryBlock = key.endsWith("_story");
    if (isExplParagraph) {
      splitIntoConceptCards(el, entry[lang]);
    } else if (isStoryBlock) {
      el.innerHTML = entry[lang].split(/\n\n+/).map((p) => `<p>${p.trim()}</p>`).join("");
    } else {
      el.textContent = entry[lang];
    }
  });

  document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
    btn.classList.toggle("is-active", btn.getAttribute("data-lang-btn") === lang);
  });

  localStorage.setItem("site-lang", lang);

  if (typeof initListenButtons === "function") initListenButtons();
  if (typeof initStoryAudio === "function") initStoryAudio();

  // Let open, stateful components refresh their language-dependent content immediately.
  document.dispatchEvent(new CustomEvent("site-language-change", { detail: { lang } }));
}

function wireTrack3Translations() {
  document.querySelectorAll('.lesson-detail[id^="lecon-3-"]').forEach((lesson) => {
    const number = lesson.id.replace("lecon-", "").replace("-", "_");
    const keyPrefix = `t${number}`;

    const objective = lesson.querySelector(".lesson-objective");
    const objectiveLabel = objective?.querySelector("strong");
    if (objective) objective.setAttribute("data-i18n", `${keyPrefix}_obj`);
    if (objectiveLabel) objectiveLabel.setAttribute("data-i18n", "lbl_objective");

    const title = lesson.querySelector(".lesson-detail-head h2");
    if (title) title.setAttribute("data-i18n", `${keyPrefix}_heading`);
    const tocTitle = document.querySelector(`.lesson-toc a[href="#${lesson.id}"]`);
    if (tocTitle) tocTitle.setAttribute("data-i18n", `${keyPrefix}_heading`);

    const hook = lesson.querySelector(".lesson-hook");
    if (hook) hook.setAttribute("data-i18n", `${keyPrefix}_hook`);

    const explanationHeading = [...lesson.querySelectorAll(".lesson-body > h3")]
      .find((heading) => heading.textContent.trim() === "Explanation");
    const explanation = explanationHeading?.nextElementSibling;
    if (explanation?.tagName === "P") explanation.setAttribute("data-i18n", `${keyPrefix}_expl`);
    if (explanationHeading) explanationHeading.setAttribute("data-i18n", "lbl_explanation");

    const headingKeys = {
      "Why this matters": "lbl_why_matters",
      "Quick reference / pattern": "lbl_reference",
      "Natural French examples + English meaning": "lbl_natural_examples",
      "Common mistake / warning": "lbl_common_mistake",
      "Quick check": "lbl_quick_check",
      "Guided exercise": "lbl_guided_exercise",
      "Real communication exercise": "lbl_communication_exercise",
      "Your Turn": "lbl_your_turn"
    };
    lesson.querySelectorAll(".lesson-body > h3").forEach((heading) => {
      const key = headingKeys[heading.textContent.trim()];
      if (key) heading.setAttribute("data-i18n", key);
    });

    // Keep the French examples in track-3.html paired with their own data-audio text.
    // The older t3_*_ex* translations describe different examples and caused buttons to
    // speak a different sentence from the one displayed. Do not translate these list items.

    const exercise = lesson.querySelector(".lesson-exercise");
    if (exercise) exercise.setAttribute("data-i18n", `${keyPrefix}_exercise`);

    const yourTurn = lesson.querySelector(".lesson-tryit:last-of-type");
    if (yourTurn) yourTurn.setAttribute("data-i18n", `${keyPrefix}_tryit`);
  });
}

function initLangToggle() {
  wireTrack3Translations();
  const saved = localStorage.getItem("site-lang") || "fr";
  applyLanguage(saved);

  const toggle = document.getElementById("langToggle");
  if (toggle) {
    toggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-lang");
      applyLanguage(current === "fr" ? "en" : "fr");
    });
  }
}

document.addEventListener("DOMContentLoaded", initLangToggle);

// ============================================
// BASIC COPY DETERRENT (not foolproof — see note)
// ============================================
document.addEventListener("contextmenu", function (e) {
  e.preventDefault();
});
document.addEventListener("copy", function (e) {
  e.preventDefault();
});

// ============================================
// TAP-TO-LISTEN (French pronunciation via the browser's built-in voice)
// Adds a small speaker button after each example line so learners can
// hear it read aloud. Uses the Web Speech API — no audio files needed.
// Voice quality depends on the visitor's device/browser.
// ============================================
// Keep the available voices up to date. Some browsers load voices asynchronously.
let cachedVoices = [];
if ("speechSynthesis" in window) {
  cachedVoices = window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => {
    cachedVoices = window.speechSynthesis.getVoices();
  };
}

let activeLessonListenUtterance = null;

function initListenButtons() {
  if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return;

  document.querySelectorAll(".lesson-examples li").forEach((li) => {
    if (li.querySelector(".listen-btn")) return;
    const frenchPart = (li.dataset.audio || "").trim();
    if (!frenchPart) return;

    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "listen-btn";
    btn.setAttribute("aria-label", "Écouter la prononciation");
    btn.title = "Écouter en français";
    btn.innerHTML = "🔊";
    btn.addEventListener("click", () => {
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
        window.speechSynthesis.cancel();
      }
      document.querySelectorAll(".lesson-examples .listen-btn.is-playing").forEach((activeBtn) => {
        activeBtn.classList.remove("is-playing");
      });

      const utterance = new SpeechSynthesisUtterance(frenchPart);
      utterance.lang = "fr-FR";
      utterance.rate = 0.9;
      const frenchVoice = cachedVoices.find((v) => v.lang && v.lang.toLowerCase().startsWith("fr"));
      if (frenchVoice) utterance.voice = frenchVoice;

      activeLessonListenUtterance = utterance;
      const clearPlayingState = () => {
        if (activeLessonListenUtterance !== utterance) return;
        activeLessonListenUtterance = null;
        btn.classList.remove("is-playing");
      };
      utterance.onend = clearPlayingState;
      utterance.onerror = (event) => {
        clearPlayingState();
        console.warn("French audio playback failed:", event.error || "unknown speech error");
      };

      btn.classList.add("is-playing");
      try {
        window.speechSynthesis.speak(utterance);
      } catch (error) {
        clearPlayingState();
        console.error("Could not start French audio playback:", error);
      }
    });
    li.appendChild(btn);
  });
}

window.addEventListener("pagehide", () => {
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
  document.querySelectorAll(".lesson-examples .listen-btn.is-playing").forEach((btn) => {
    btn.classList.remove("is-playing");
  });
  activeLessonListenUtterance = null;
});

document.addEventListener("DOMContentLoaded", initListenButtons);

function initStoryAudio() {
  if (!("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return;

  document.querySelectorAll("[data-story-audio]").forEach((wrap) => {
    const story = wrap.previousElementSibling;
    if (!story || !story.classList.contains("story-block")) return;
    const button = wrap.querySelector("button");
    if (!button || button.dataset.bound === "true") return;
    button.dataset.bound = "true";
    button.addEventListener("click", () => {
      const frenchText = Array.from(story.querySelectorAll("p"))
        .map((p) => p.textContent.trim()).filter(Boolean).join(" ");
      if (!frenchText) return;
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(frenchText);
      utterance.lang = "fr-FR";
      utterance.rate = 0.9;
      const frenchVoice = cachedVoices.find((v) => v.lang && v.lang.toLowerCase().startsWith("fr"));
      if (frenchVoice) utterance.voice = frenchVoice;
      button.classList.add("is-playing");
      utterance.onend = () => button.classList.remove("is-playing");
      utterance.onerror = () => button.classList.remove("is-playing");
      window.speechSynthesis.speak(utterance);
    });
  });

  document.querySelectorAll("[data-track-story-audio]").forEach((button) => {
    if (button.dataset.bound === "true") return;
    button.dataset.bound = "true";
    button.addEventListener("click", () => {
      const lesson = button.closest(".lesson-detail");
      if (!lesson) return;
      const frenchText = Array.from(lesson.querySelectorAll(".dialogue-text p"))
        .map((p) => p.textContent.trim()).filter(Boolean).join(" ");
      if (!frenchText) return;
      if (window.speechSynthesis.speaking || window.speechSynthesis.pending) window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(frenchText);
      utterance.lang = "fr-FR";
      utterance.rate = 0.9;
      const frenchVoice = cachedVoices.find((v) => v.lang && v.lang.toLowerCase().startsWith("fr"));
      if (frenchVoice) utterance.voice = frenchVoice;
      button.classList.add("is-playing");
      utterance.onend = () => button.classList.remove("is-playing");
      utterance.onerror = () => button.classList.remove("is-playing");
      window.speechSynthesis.speak(utterance);
    });
  });
}

// ============================================
// CULTURE CATEGORIES — five doors into Uganda, each with
// two short stories and a photo carousel (8 placeholder slots,
// no video).
// ============================================
const cultureCategories = {
  coutumes: {
    name: { fr: "Coutumes", en: "Customs" },
    stories: [
      {
        title: { fr: "Se saluer en Ouganda", en: "Greeting Someone in Uganda" },
        fr: "En Ouganda, une salutation ne se résume jamais à un simple « bonjour » lancé en passant. Saluer quelqu'un, c'est prendre le temps de demander comment va sa famille, son travail, sa santé — même si on est pressé. Ignorer ce rituel peut sembler froid, presque impoli.\n\nLes salutations varient aussi selon la langue et la région : « Oli otya » en luganda, une poignée de main appuyée, parfois accompagnée d'une légère inclinaison de la tête pour montrer le respect envers un aîné. Prendre le temps de bien saluer, c'est déjà montrer qu'on considère l'autre.",
        en: "In Uganda, a greeting is never just a quick \"hello\" tossed out in passing. Greeting someone means taking the time to ask how their family is, their work, their health — even if you're in a hurry. Skipping this ritual can come across as cold, almost rude.\n\nGreetings also vary by language and region: \"Oli otya\" in Luganda, a firm handshake, sometimes with a slight bow of the head to show respect for an elder. Taking the time to greet someone properly is already a way of showing you value them."
      },
      {
        title: { fr: "L'hospitalité ougandaise", en: "Ugandan Hospitality" },
        fr: "Chez nous, un invité ne repart jamais les mains vides — ni le ventre vide. Arriver chez quelqu'un, même sans prévenir, déclenche presque automatiquement une offre à manger ou à boire. Refuser peut être perçu comme un léger manque de respect envers l'hôte.\n\nCette générosité dépasse le cercle familial. Un voisin, un ami d'un ami, parfois même un inconnu de passage, peut se voir offrir un repas ou un endroit où dormir. C'est une valeur profondément ancrée : accueillir l'autre, quel qu'il soit, fait partie de ce que signifie bien vivre ensemble.",
        en: "Here, a guest never leaves empty-handed — or empty-stomached. Showing up at someone's home, even unannounced, almost automatically triggers an offer of food or drink. Refusing can be seen as a small slight to the host.\n\nThis generosity goes beyond family. A neighbor, a friend of a friend, sometimes even a passing stranger, might be offered a meal or a place to sleep. It's a deeply rooted value: welcoming others, whoever they are, is part of what it means to live well together."
      }
    ]
  },
  arts: {
    name: { fr: "Les Arts", en: "The Arts" },
    stories: [
      {
        title: { fr: "Wakaliwood, le Hollywood des bidonvilles", en: "Wakaliwood, the Slum's Hollywood" },
        fr: "Dans le quartier de Wakaliga, à Kampala, un studio de cinéma improbable s'est fait un nom bien au-delà de l'Ouganda : Wakaliwood. Fondé par Isaac Nabwana, ancien maçon devenu réalisateur autodidacte, le studio produit des films d'action à très petit budget, avec des effets spéciaux faits maison — sang en latex, explosions bricolées, cascades improvisées dans la rue.\n\nLe style volontairement excessif et l'énergie communicative des films de Wakaliwood leur ont valu un public international, notamment grâce à Internet. Ce qui a commencé comme un projet de quartier est devenu un symbole de créativité ougandaise : preuve qu'on peut raconter des histoires avec très peu de moyens, mais énormément d'imagination.",
        en: "In the Wakaliga neighborhood of Kampala, an unlikely film studio has made a name for itself far beyond Uganda: Wakaliwood. Founded by Isaac Nabwana, a former mason turned self-taught director, the studio produces ultra-low-budget action films with homemade special effects — latex blood, rigged-up explosions, improvised street stunts.\n\nThe deliberately over-the-top style and infectious energy of Wakaliwood's films have earned them an international audience, largely thanks to the internet. What started as a neighborhood project has become a symbol of Ugandan creativity: proof that you can tell stories with very little money, but enormous imagination."
      },
      {
        title: { fr: "Ndere, gardienne des danses traditionnelles", en: "Ndere, Guardian of Traditional Dance" },
        fr: "Depuis 1984, la troupe Ndere s'est donné une mission : préserver et transmettre les danses et musiques traditionnelles des différentes ethnies d'Ouganda, à une époque où beaucoup risquaient de se perdre. Chaque spectacle rassemble des danses venues de tout le pays — du bwola des Acholi aux rythmes des Baganda.\n\nAu Ndere Cultural Centre, à Kampala, les spectacles se donnent en plein air, tambours et costumes traditionnels à l'appui. Pour beaucoup de visiteurs, c'est une des façons les plus vivantes de découvrir en une seule soirée la diversité culturelle du pays.",
        en: "Since 1984, the Ndere Troupe has set itself a mission: to preserve and pass on the traditional dances and music of Uganda's many ethnic groups, at a time when much of it risked being lost. Each show brings together dances from across the country — from the Acholi's bwola to Baganda rhythms.\n\nAt the Ndere Cultural Centre in Kampala, performances are held outdoors, with drums and traditional costumes. For many visitors, it's one of the most vivid ways to experience the country's cultural diversity in a single evening."
      }
    ]
  },
  histoire: {
    name: { fr: "Histoire", en: "History" },
    stories: [
      {
        title: { fr: "Le royaume du Buganda", en: "The Kingdom of Buganda" },
        fr: "Bien avant la création de l'Ouganda moderne, le royaume du Buganda existait déjà, centré sur la région autour de Kampala. Dirigé par un roi, le Kabaka, il reste aujourd'hui l'un des royaumes traditionnels les plus influents du pays, avec son propre palais, ses cérémonies et sa structure administrative parallèle à l'État.\n\nLe Buganda n'a pas de pouvoir politique officiel dans l'Ouganda actuel, mais son influence culturelle reste immense : la langue luganda, les traditions du Kwanjula, le respect porté au Kabaka font partie du quotidien de millions d'Ougandais, bien au-delà des frontières historiques du royaume.",
        en: "Long before the creation of modern Uganda, the Kingdom of Buganda already existed, centered on the region around Kampala. Led by a king, the Kabaka, it remains one of the country's most influential traditional kingdoms today, with its own palace, ceremonies, and administrative structure running alongside the state.\n\nBuganda holds no official political power in Uganda today, but its cultural influence remains immense: the Luganda language, Kwanjula traditions, and the respect shown to the Kabaka are part of daily life for millions of Ugandans, well beyond the kingdom's historical borders."
      },
      {
        title: { fr: "Les martyrs de Namugongo", en: "The Martyrs of Namugongo" },
        fr: "Entre 1885 et 1887, un groupe de jeunes convertis chrétiens — catholiques et anglicans — furent exécutés sur ordre du Kabaka Mwanga II, à Namugongo, près de Kampala, pour avoir refusé de renoncer à leur foi. Leur histoire est devenue un événement fondateur pour les communautés chrétiennes du pays.\n\nChaque 3 juin, le Jour des Martyrs rassemble des centaines de milliers de pèlerins venus de tout l'Ouganda et de la région, marchant parfois pendant des jours pour atteindre le sanctuaire de Namugongo. C'est aujourd'hui l'un des rassemblements religieux les plus importants d'Afrique de l'Est, et un jour férié national.",
        en: "Between 1885 and 1887, a group of young Christian converts — both Catholic and Anglican — were executed on the orders of Kabaka Mwanga II at Namugongo, near Kampala, for refusing to renounce their faith. Their story became a founding event for the country's Christian communities.\n\nEvery June 3rd, Martyrs' Day draws hundreds of thousands of pilgrims from across Uganda and the wider region, some walking for days to reach the Namugongo shrine. It is today one of East Africa's largest religious gatherings, and a national public holiday."
      }
    ]
  },
  geographie: {
    name: { fr: "Géographie", en: "Geography" },
    stories: [
      {
        title: { fr: "Le lac Victoria, mer intérieure de l'Afrique", en: "Lake Victoria, Africa's Inland Sea" },
        fr: "Avec ses 68 000 km², le lac Victoria est le plus grand lac d'Afrique et le deuxième plus grand lac d'eau douce du monde. Partagé entre l'Ouganda, le Kenya et la Tanzanie, il ressemble davantage à une mer intérieure qu'à un lac : on n'en voit pas l'autre rive.\n\nPour des millions de personnes autour de ses rives, le lac est une source de vie — pêche, transport, commerce — mais aussi un défi environnemental, entre surpêche et pollution. C'est aussi de ce lac que le Nil prend sa source à Jinja, reliant l'Ouganda à l'un des fleuves les plus mythiques du monde.",
        en: "At 68,000 km², Lake Victoria is Africa's largest lake and the world's second-largest freshwater lake. Shared between Uganda, Kenya, and Tanzania, it feels more like an inland sea than a lake — you can't see the opposite shore.\n\nFor millions of people living along its shores, the lake is a source of life — fishing, transport, trade — but also an environmental challenge, caught between overfishing and pollution. It's also from this lake that the Nile takes its source at Jinja, linking Uganda to one of the world's most storied rivers."
      },
      {
        title: { fr: "Les Rwenzori, montagnes de la lune", en: "The Rwenzori, Mountains of the Moon" },
        fr: "À la frontière avec la République démocratique du Congo, la chaîne des Rwenzori s'élève jusqu'à plus de 5 000 mètres, avec des sommets enneigés en plein équateur — une rareté qui a longtemps intrigué les explorateurs. Les Grecs anciens les auraient surnommées « montagnes de la lune », les imaginant comme la source mythique du Nil.\n\nLa végétation change radicalement avec l'altitude : forêt tropicale dense, puis bruyère géante, puis paysage presque lunaire près des glaciers. C'est une randonnée exigeante, réservée aux plus aventureux, mais aussi l'un des paysages les plus spectaculaires et les moins visités d'Ouganda.",
        en: "On the border with the Democratic Republic of Congo, the Rwenzori range rises to over 5,000 meters, with snow-capped peaks right on the equator — a rarity that long intrigued explorers. The ancient Greeks are said to have called them the \"Mountains of the Moon,\" imagining them as the mythical source of the Nile.\n\nVegetation shifts dramatically with altitude: dense tropical forest, then giant heather, then an almost lunar landscape near the glaciers. It's a demanding trek, reserved for the most adventurous, but also one of Uganda's most spectacular and least-visited landscapes."
      }
    ]
  },
  gastronomie: {
    name: { fr: "Gastronomie", en: "Food" },
    stories: [
      {
        title: { fr: "Le rolex, l'icône des rues ougandaises", en: "The Rolex, Icon of Ugandan Streets" },
        fr: "Non, ce n'est pas une montre. Le rolex — contraction de « rolled eggs » — est sans doute le street food le plus emblématique d'Ouganda : une omelette roulée dans un chapati chaud, souvent garnie de tomates, d'oignons et de chou. Simple, rapide, bon marché, et absolument partout.\n\nOn le trouve à chaque coin de rue, préparé sur un petit stand par un « rolex guy » qui bat les œufs à la demande. Pour beaucoup d'Ougandais, c'est le repas de rue par excellence — petit-déjeuner, déjeuner ou en-cas de minuit — et une véritable fierté nationale, au point d'avoir son propre festival annuel à Kampala.",
        en: "No, it's not a watch. The rolex — short for \"rolled eggs\" — is arguably Uganda's most iconic street food: an omelet rolled inside a warm chapati, often filled with tomatoes, onions, and cabbage. Simple, fast, cheap, and absolutely everywhere.\n\nYou'll find it on every street corner, cooked to order at a small stand by a \"rolex guy\" who beats the eggs fresh each time. For many Ugandans, it's the ultimate street meal — breakfast, lunch, or a midnight snack — and a genuine source of national pride, with its own annual festival in Kampala."
      },
      {
        title: { fr: "Le matooke, pilier du repas ougandais", en: "Matooke, the Backbone of a Ugandan Meal" },
        fr: "Pour beaucoup d'Ougandais, un repas sans matooke n'est pas tout à fait un repas. Cette variété de banane verte, cuite à la vapeur puis écrasée en une purée dense, accompagne la plupart des plats principaux, surtout dans le sud et le centre du pays.\n\nSa préparation traditionnelle demande du temps : les bananes sont épluchées, enveloppées dans leurs propres feuilles, puis cuites à la vapeur pendant des heures sur un feu doux. Le résultat est doux, légèrement sucré, et sert de base neutre pour accompagner sauce d'arachide, ragoût de viande ou légumes. Simple en apparence, le matooke est un pilier culturel autant que culinaire.",
        en: "For many Ugandans, a meal without matooke isn't quite a meal. This variety of green banana, steamed and mashed into a dense purée, accompanies most main dishes, especially in the south and center of the country.\n\nTraditional preparation takes time: the bananas are peeled, wrapped in their own leaves, then steamed for hours over a low fire. The result is soft, lightly sweet, and serves as a neutral base for groundnut sauce, meat stew, or vegetables. Simple in appearance, matooke is as much a cultural pillar as a culinary one."
      }
    ]
  },
  culture: {
    name: { fr: "Culture", en: "Culture" },
    stories: [
      {
        title: { fr: "Un dimanche en Ouganda", en: "A Sunday in Uganda" },
        fr: "Un dimanche matin, les rues peuvent sembler plus calmes que d'habitude, mais les maisons, elles, sont déjà en mouvement. On repasse une tenue, on appelle les enfants, on vérifie qu'on n'a pas oublié le sac. Dans beaucoup de familles, la journée commence par l'église ou la mosquée. Ce n'est pas seulement une question d'heure : c'est un rendez-vous avec sa communauté.\n\nOn s'habille pour marquer le jour. Une gomesi aux manches bouffantes peut illuminer une cour; un kanzu blanc se porte volontiers lors des grandes occasions. Après le service, les salutations s'étirent. Il faut demander des nouvelles, reconnaître les visages, échanger quelques mots avant de rentrer. La journée ne se mesure pas à la vitesse à laquelle on la traverse.\n\nPuis vient le déjeuner, souvent le vrai centre de gravité du dimanche. Matooke, riz, poulet ou haricots arrivent sur la table, et il n'est pas rare qu'un voisin ou un proche se joigne au repas. Une visite imprévue n'est pas une intrusion à expliquer : c'est une occasion de tirer une chaise de plus.\n\nL'après-midi ralentit sans devenir silencieux. Dans la cour, les enfants jouent; dehors, les adultes discutent de la semaine, du football, de ce qui se prépare. Le dimanche ougandais rappelle qu'un jour de repos peut être très vivant : il laisse de la place aux gens, aux conversations et à un repas qu'on n'a aucune envie de finir trop vite.",
        en: "On a Sunday morning, the streets may look quieter than usual, but homes are already busy. Clothes are being pressed, children called, bags checked. In many families the day begins at church or at the mosque. It is not just an appointment on the calendar; it is a time to be with the community.\n\nPeople dress to mark the day. A gomesi with its full sleeves can brighten a courtyard; a white kanzu is often worn for important occasions. After the service, greetings take their time. People ask after one another, recognize familiar faces, and exchange a few words before heading home. The day is not measured by how quickly it is crossed.\n\nThen comes lunch, often the true centre of a Sunday. Matooke, rice, chicken, or beans reach the table, and a neighbour or relative may easily join the meal. An unannounced visit is not an interruption requiring an apology; it is a reason to pull up another chair.\n\nThe afternoon slows without falling silent. Children play in the yard while adults talk outside about the week, football, and coming plans. A Ugandan Sunday shows that a day of rest can be full of life: it makes room for people, conversation, and a meal nobody is in a hurry to end."
      },
      {
        title: { fr: "Les marchés de Kampala", en: "The Markets of Kampala" },
        fr: "À Kampala, aller au marché commence rarement par une liste parfaitement respectée. À peine entré à Owino, Nakasero ou Kalerwe, on est happé par les appels des vendeuses, les piles de tomates, le parfum des épices et le bruit des pas. Quelqu'un vous lance un surnom affectueux; quelqu'un d'autre promet le meilleur prix. Le marché vous répond avant même que vous ayez posé une question.\n\nChaque lieu a son caractère. Owino est célèbre pour ses vêtements de seconde main et ses allées où l'on peut dénicher une veste, des chaussures ou un tissu inattendu. À Nakasero, les fruits et légumes colorent les étals. Kalerwe est souvent associé aux prix serrés et à une circulation qui demande un peu de patience.\n\nMarchander y est une conversation, pas seulement une bataille de chiffres. On compare, on plaisante, on revient vers le même étal; parfois un morceau de fruit est tendu « pour goûter ». Cela ne signifie pas que tout est facile ou que tout le monde a du temps à perdre. C'est plutôt une manière très sociale de décider, de reconnaître un client et de faire vivre un petit commerce.\n\nEntre les sacs de charbon, les régimes de bananes et les paniers de légumes, on croise aussi des connaissances et l'on échange les nouvelles du quartier. On repart avec un sac plus lourd, peut-être avec une bonne affaire, mais surtout avec l'impression d'avoir traversé un morceau de la ville. À Kampala, le marché nourrit les cuisines; il nourrit aussi les liens.",
        en: "In Kampala, a market trip rarely begins and ends with a perfectly followed list. The moment you enter Owino, Nakasero, or Kalerwe, vendors' calls, stacks of tomatoes, the scent of spices, and the sound of feet pull you in. Someone offers an affectionate nickname; someone else promises the best price. The market answers before you have asked a question.\n\nEach place has its own character. Owino is known for second-hand clothes and lanes where a jacket, shoes, or an unexpected piece of fabric may turn up. At Nakasero, fruit and vegetables bring colour to the stalls. Kalerwe is often associated with keen prices and a bustle that asks for patience.\n\nHaggling is a conversation, not merely a contest of numbers. People compare, joke, return to the same stall; sometimes a piece of fruit is offered \"to taste.\" That does not mean everything is easy or that everyone has time to spare. It is a social way to decide, to recognize a customer, and to keep a small business alive.\n\nAmong sacks of charcoal, banana bunches, and baskets of vegetables, people also meet acquaintances and exchange neighbourhood news. You leave with a heavier bag, perhaps with a bargain, but above all with the feeling of having crossed a piece of the city. In Kampala, the market feeds kitchens; it also feeds relationships."
      },
      {
        title: { fr: "Le gomesi et le kanzu, l'élégance ougandaise", en: "Gomesi and Kanzu, Ugandan Elegance" },
        fr: "À un kwanjula ou à un mariage, on comprend vite que les vêtements participent à la fête. Avant même que la musique commence, les couleurs des gomesi remplissent la cour et les kanzu blancs donnent aux hommes une allure cérémonieuse. Ce ne sont pas de simples tenues « traditionnelles » sorties pour une photo : elles disent que le moment compte.\n\nLe gomesi, très associé à la culture baganda, se reconnaît à ses manches généreuses, à sa taille marquée et à sa longue jupe. Il peut être sobre ou éclatant, choisi avec des bijoux et un sash assorti. Le kanzu, longue tunique blanche portée par les hommes, accompagne quant à lui les cérémonies, les prières et les moments formels. Selon l'occasion, une veste peut le compléter.\n\nLes deux vêtements demandent du soin. On parle du tissu, de la coupe, de la manière de le porter; les préparatifs deviennent déjà une part de l'événement. Ils relient aussi les générations : une tante peut aider à ajuster une gomesi, un aîné rappeler ce qui convient à la cérémonie.\n\nAujourd'hui, Kampala est aussi une ville de jeans, de baskets et de mode contemporaine. C'est justement ce contraste qui donne au gomesi et au kanzu leur force. Les porter ne revient pas à tourner le dos au présent. C'est choisir, pour une journée importante, une élégance qui porte une mémoire familiale et culturelle.",
        en: "At a kwanjula or a wedding, it quickly becomes clear that clothes are part of the celebration. Before the music starts, brightly coloured gomesi fill the courtyard and white kanzu give the men a ceremonial presence. These are not simply \"traditional outfits\" brought out for a photograph: they say that the occasion matters.\n\nThe gomesi, closely associated with Baganda culture, is known for its generous sleeves, shaped waist, and long skirt. It may be understated or vivid, matched with jewellery and a sash. The kanzu, a long white tunic worn by men, belongs at ceremonies, prayers, and formal moments. A jacket may be added depending on the occasion.\n\nBoth garments invite care. People discuss the fabric, the cut, and how to wear them; getting ready becomes part of the event itself. They also connect generations: an aunt may help adjust a gomesi, while an elder may remind someone what suits the ceremony.\n\nKampala is also a city of jeans, trainers, and contemporary fashion. That contrast is exactly what gives the gomesi and kanzu their power. Wearing them is not a rejection of the present. On an important day, it is a choice of elegance that carries family and cultural memory."
      },
      {
        title: { fr: "Les boda-bodas, le pouls de la ville", en: "Boda-Bodas, the City's Pulse" },
        fr: "Quand la circulation se bloque à Kampala et que les voitures semblent ne plus avancer, on entend souvent le bourdonnement d'une moto avant de la voir. Les boda-bodas se glissent dans les rues, attendent aux carrefours et proposent une réponse immédiate à la grande question de la ville : comment arriver à l'heure ?\n\nLe nom viendrait de l'expression « border to border », héritée des motos qui transportaient des passagers près des frontières. Aujourd'hui, le boda-boda fait partie du paysage urbain et bien au-delà : il emmène au travail, au marché, à un rendez-vous ou au dernier bout du chemin quand le taxi collectif ne va plus jusqu'à la porte.\n\nUn trajet se négocie d'abord : destination, prix, parfois itinéraire. Pour les habitués, le conducteur connu devient une petite ressource du quotidien. Mais l'efficacité ne doit pas faire oublier la prudence. Casque, vitesse raisonnable et conducteur attentif comptent; la moto partage la route avec des piétons, des taxis et une circulation imprévisible.\n\nLe boda-boda n'est donc pas seulement une image animée de Kampala. Il révèle une ville qui cherche sans cesse des moyens de se déplacer, de travailler et de s'adapter. Dans son vrombissement, il y a l'urgence d'un rendez-vous, mais aussi l'ingéniosité ordinaire qui maintient la ville en mouvement.",
        en: "When Kampala traffic locks up and cars seem unable to move, the buzz of a motorcycle is often heard before it is seen. Boda-bodas weave through streets, wait at junctions, and offer an immediate answer to the city's big question: how do you get there on time?\n\nThe name is commonly linked to \"border to border,\" recalling motorcycles that carried passengers near the borders. Today the boda-boda is part of the urban landscape and far beyond it: it takes people to work, the market, an appointment, or along the final stretch when a shared taxi does not reach the door.\n\nA journey begins with a negotiation: destination, fare, and sometimes route. For regular passengers, a familiar rider can become a small but important part of everyday life. Yet efficiency should not hide the need for care. A helmet, sensible speed, and an attentive rider matter; motorcycles share the road with pedestrians, taxis, and unpredictable traffic.\n\nA boda-boda is not simply a lively image of Kampala. It reveals a city constantly finding ways to move, work, and adapt. Its engine carries the urgency of an appointment, but also the everyday ingenuity that keeps the city going."
      },
      {
        title: { fr: "Les clans, une famille élargie", en: "Clans, an Extended Family" },
        fr: "Dans une conversation de famille ou lors d'une cérémonie baganda, une question peut arriver très naturellement : « Tu es de quel clan ? » Pour quelqu'un qui découvre l'Ouganda, elle peut surprendre. Pourtant, elle ouvre souvent une discussion sur les liens, les aînés et la place de chacun dans une histoire plus vaste.\n\nChez les Baganda, le clan — ekika — relie des personnes par une lignée et par un totem, souvent un animal, une plante ou un élément naturel. Les noms de clans, comme Ngeye (le singe) ou Ffumbe (la civette), ne sont pas de simples étiquettes. Ils portent des récits, des règles de respect et une mémoire transmise au sein des familles.\n\nLe clan ne remplace pas la famille proche, et il ne résume pas à lui seul l'identité d'un Ougandais. L'Ouganda rassemble de nombreuses communautés, chacune avec ses propres façons de penser la parenté. Mais dans le Buganda, savoir son ekika peut aider à situer des relations, à honorer les aînés et à comprendre certaines règles sociales, notamment autour du mariage.\n\nDerrière cette question apparemment simple se trouve une idée forte : personne n'arrive seul dans une pièce. On arrive aussi avec des liens, des responsabilités et des histoires. C'est peut-être pour cela qu'elle est si souvent posée avec curiosité plutôt qu'avec formalité.",
        en: "In a family conversation or at a Baganda ceremony, a question may come quite naturally: \"Which clan are you from?\" To someone discovering Uganda, it can be surprising. Yet it often opens a conversation about ties, elders, and each person's place in a larger story.\n\nAmong the Baganda, a clan—ekika—connects people through lineage and a totem, often an animal, plant, or natural element. Clan names such as Ngeye (monkey) or Ffumbe (civet) are not mere labels. They carry stories, rules of respect, and a memory passed through families.\n\nA clan does not replace the immediate family, nor does it alone define a Ugandan's identity. Uganda brings together many communities, each with its own ways of understanding kinship. But in Buganda, knowing one's ekika can help place relationships, honour elders, and understand certain social rules, including those around marriage.\n\nBehind this seemingly simple question is a powerful idea: no one enters a room alone. People also arrive with ties, responsibilities, and stories. Perhaps that is why the question is so often asked with curiosity rather than ceremony."
      },
      {
        title: { fr: "Le football, une passion nationale", en: "Football, a National Passion" },
        fr: "Il suffit qu'un match important commence pour qu'une conversation change de rythme. Devant un écran dans un café, dans un salon ou près d'un petit kiosque, chacun a son avis sur la composition, l'arbitrage et le but qui aurait dû être marqué. Le football donne à beaucoup d'Ougandais une langue commune, même entre personnes qui viennent de se rencontrer.\n\nLa Premier League anglaise occupe une place énorme dans ces discussions, mais la passion ne s'arrête pas aux clubs européens. Les Cranes, l'équipe nationale masculine, et les compétitions locales suscitent leur propre ferveur. Dans les quartiers, des enfants transforment un espace libre en terrain et prolongent le match jusqu'à ce que la lumière baisse.\n\nCe qui compte n'est pas seulement le score. Le match permet de se retrouver, de taquiner un ami qui soutient l'autre équipe, de commenter une action avec des inconnus devenus alliés le temps d'une mi-temps. Une victoire offre de quoi parler pendant des jours; une défaite aussi, souvent avec autant de passion.\n\nLe football ne résout pas les différences du quotidien, mais il crée une scène où elles peuvent se mêler. Pendant quatre-vingt-dix minutes, la ville écoute, répond et débat. Puis le coup de sifflet final n'interrompt pas vraiment l'histoire : il la déplace dans la rue, le taxi et la conversation du lendemain.",
        en: "All it takes is the start of an important match for a conversation to change pace. In front of a screen at a café, in a sitting room, or beside a small kiosk, everyone has an opinion about the lineup, the referee, and the goal that should have been scored. Football gives many Ugandans a shared language, even when they have only just met.\n\nEngland's Premier League has a huge place in these conversations, but the passion does not end with European clubs. The Cranes, the men's national team, and local competitions inspire their own excitement. In neighbourhoods, children turn an open space into a pitch and keep playing until the light fades.\n\nThe score is not the only thing that matters. A match is a reason to gather, tease a friend who supports the other side, and analyse a move with strangers who become allies for one half. A win supplies conversation for days; a loss does too, often with just as much feeling.\n\nFootball does not erase everyday differences, but it creates a space where they can mingle. For ninety minutes the city listens, answers, and argues. The final whistle does not really end the story: it carries it into the street, the taxi, and the next day's conversation."
      },
      {
        title: { fr: "Le rire ougandais, l'essor du stand-up", en: "Ugandan Laughter and the Rise of Stand-Up" },
        fr: "Dans une salle de Kampala, le rire peut commencer avant même que le comédien ait fini sa phrase. Une remarque sur les embouteillages, un parent trop direct ou une promesse de boda-boda suffit parfois : le public reconnaît immédiatement une situation qu'il connaît trop bien. C'est là que le stand-up trouve sa force, dans ce petit éclair de reconnaissance partagé.\n\nLa scène ougandaise de la comédie a grandi grâce aux spectacles, aux émissions et aux vidéos qui circulent en ligne. Les humoristes puisent dans la vie quotidienne : le travail, les relations, les langues qui se croisent, les habitudes de quartier ou les petites contradictions de la ville. Ils ne racontent pas une Ouganda abstraite; ils mettent un projecteur sur les détails que le public voit chaque jour.\n\nL'humour peut être tendre, absurde, mordant ou très physique. Il demande aussi au public de connaître le contexte : pourquoi telle expression luganda fait rire, pourquoi une scène de famille est familière, pourquoi un trajet ordinaire devient une aventure. Une bonne blague révèle souvent autant qu'elle amuse.\n\nRire ensemble ne rend pas les difficultés moins réelles. Mais cela permet de les regarder de côté, avec un peu d'air et beaucoup de complicité. Quand une salle éclate de rire devant une vérité très locale, elle dit aussi : « nous reconnaissons cette vie, et nous la partageons ».",
        en: "In a Kampala room, laughter can start before the comedian has even finished the sentence. A remark about traffic, a parent who is too direct, or a boda-boda promise may be enough: the audience immediately recognizes a situation it knows all too well. That small shared flash of recognition is where stand-up finds its power.\n\nUganda's comedy scene has grown through live shows, programmes, and videos shared online. Comedians draw on everyday life: work, relationships, languages crossing paths, neighbourhood habits, and the small contradictions of the city. They do not describe an abstract Uganda; they put a spotlight on details the audience sees every day.\n\nThe humour may be affectionate, absurd, sharp, or highly physical. It also asks the audience to know the context: why a Luganda expression is funny, why a family scene feels familiar, or why an ordinary journey becomes an adventure. A good joke often reveals as much as it entertains.\n\nLaughing together does not make difficulties less real. But it can make space to look at them from the side, with a little breathing room and plenty of complicity. When a room bursts into laughter at a very local truth, it is also saying: \"We recognize this life, and we share it.\""
      },
      {
        title: { fr: "Le Luga-Flow, la fierté de la langue", en: "Luga-Flow, Pride in Language" },
        fr: "On peut entendre une chanson à Kampala sans saisir chaque mot et sentir tout de même qu'elle appartient à la ville. Le rythme, les ad-libs, une phrase en luganda reprise par le public : la langue devient une partie du son. C'est l'une des forces du Luga-Flow, ce rap et cette écriture urbaine qui placent le luganda au centre de la musique contemporaine.\n\nLe luganda est largement parlé dans le centre de l'Ouganda et sert souvent de langue de communication à Kampala, aux côtés de l'anglais et de nombreuses autres langues ougandaises. Dans la musique, son usage ne relève pas seulement de la traduction. Ses images, ses jeux de mots et sa musicalité permettent de raconter la ville avec ses propres références.\n\nLe Luga-Flow a donné une visibilité particulière à des artistes qui choisissent de rapper, chanter ou mélanger les langues sans demander la permission de sonner ailleurs. Les paroles peuvent parler d'ambition, d'amour, de quartier, de politique quotidienne ou d'humour. Elles peuvent aussi circuler très loin, même lorsque certains auditeurs cherchent encore le sens d'un mot.\n\nCette musique rappelle qu'une langue ne vit pas seulement dans les livres ou les cours. Elle vit quand on la transforme, quand on la fait rimer, quand une foule la crie en même temps. Entendre du luganda dans un morceau, c'est entendre une ville qui parle avec son propre rythme.",
        en: "You can hear a song in Kampala without catching every word and still feel that it belongs to the city. The beat, the ad-libs, a Luganda phrase repeated by the crowd: language becomes part of the sound. That is one of the strengths of Luga-Flow, the urban rap and writing that place Luganda at the centre of contemporary music.\n\nLuganda is widely spoken in central Uganda and often serves as a language of communication in Kampala, alongside English and many other Ugandan languages. In music, using it is not merely a matter of translation. Its images, wordplay, and musicality make it possible to tell the city through its own references.\n\nLuga-Flow has given particular visibility to artists who choose to rap, sing, or mix languages without asking permission to sound like somewhere else. Lyrics may explore ambition, love, neighbourhood life, everyday politics, or humour. They can also travel far, even when some listeners are still working out the meaning of a word.\n\nThe music is a reminder that a language does not live only in books or lessons. It lives when people reshape it, make it rhyme, and hear a crowd shout it together. Hearing Luganda in a track is hearing a city speak in its own rhythm."
      }
    ]
  },
  voyages: {
    name: { fr: "Voyages", en: "Travel" },
    stories: [
      {
        title: { fr: "La source du Nil à Jinja", en: "The Source of the Nile, Jinja" },
        fr: "À Jinja, le Nil quitte le lac Victoria et commence son voyage de plus de 6 000 kilomètres jusqu'en Égypte. C'est ici que l'explorateur britannique John Speke a « découvert » la source du fleuve en 1862 — même si les communautés locales la connaissaient depuis toujours.\n\nAujourd'hui, Jinja attire les amateurs de sensations fortes : rafting sur les rapides, kayak, tyrolienne au-dessus de l'eau. Mais on peut aussi simplement s'asseoir au bord du fleuve, regarder l'eau bleue-verte s'écouler calmement, et se dire qu'elle finira sa course des milliers de kilomètres plus loin.",
        en: "At Jinja, the Nile leaves Lake Victoria and begins its journey of over 6,000 kilometers to Egypt. It was here that British explorer John Speke \"discovered\" the river's source in 1862 — even though local communities had always known it.\n\nToday, Jinja draws thrill-seekers: white-water rafting, kayaking, zip-lining over the water. But you can also simply sit by the river, watch the blue-green water flow calmly by, and think about how it will end its journey thousands of kilometers away."
      },
      {
        title: { fr: "Bwindi, la forêt des gorilles des montagnes", en: "Bwindi, the Mountain Gorilla Forest" },
        fr: "La forêt impénétrable de Bwindi, au sud-ouest de l'Ouganda, abrite près de la moitié des gorilles des montagnes qui existent encore dans le monde. Marcher dans cette forêt dense et humide, guidé par des pisteurs qui connaissent chaque famille de gorilles par son nom, est une expérience rare.\n\nQuand on croise enfin un groupe — un dos argenté imposant, des jeunes qui jouent dans les branches — le silence s'impose de lui-même. On reste là, à quelques mètres, une heure au maximum, pour ne pas perturber leur quotidien. Peu d'endroits au monde rapprochent autant d'un animal sauvage aussi majestueux.",
        en: "Bwindi Impenetrable Forest, in southwestern Uganda, is home to nearly half of the world's remaining mountain gorillas. Walking through this dense, humid forest, guided by trackers who know each gorilla family by name, is a rare experience.\n\nWhen you finally come across a group — an imposing silverback, youngsters playing in the branches — silence falls naturally. You stay there, just a few meters away, for an hour at most, so as not to disturb their daily life. Few places in the world bring you this close to such a majestic wild animal."
      }
    ]
  },
  tradition: {
    name: { fr: "Tradition", en: "Tradition" },
    stories: [
      {
        title: { fr: "Le Kwanjula, cérémonie d'introduction", en: "The Kwanjula, an Introduction Ceremony" },
        fr: "Avant que la fête ne commence vraiment, la cour s'anime déjà. Les gomesi aux couleurs vives se croisent, les kanzu blancs sont soigneusement ajustés, et l'on attend la famille qui arrive. Chez les Baganda, le Kwanjula est le moment où un homme est présenté officiellement à la famille de la femme qu'il souhaite épouser.\n\nIl ne s'agit pas seulement de deux personnes. La rencontre met aussi en présence deux familles, avec leurs aînés, leurs amis, leurs histoires et leurs attentes. La famille du futur marié apporte des présents préparés avec attention pour les parents et les proches de la mariée. Selon les familles, leur composition et le déroulement de la journée peuvent varier, mais le geste dit la considération et le désir de créer un lien.\n\nLes échanges ont souvent une part de cérémonie et une part de jeu. On se présente, on plaisante, on laisse parfois la parole aux personnes chargées de guider la rencontre. Les ssenga, les tantes paternelles, peuvent accompagner la mariée dans cette période en lui transmettant conseils et repères familiaux. La musique, les salutations et les rires empêchent le moment de devenir trop solennel.\n\nÀ la fin, le Kwanjula laisse davantage qu'un souvenir de beaux vêtements ou de cadeaux alignés. Il marque une porte franchie ensemble : avant le mariage, deux familles ont pris le temps de se voir, de se reconnaître et de faire une place à une nouvelle relation.",
        en: "Before the celebration truly begins, the courtyard is already coming alive. Bright gomesi move past one another, white kanzu are carefully adjusted, and people wait for the arriving family. Among the Baganda, the Kwanjula is the moment when a man is formally introduced to the family of the woman he hopes to marry.\n\nIt is not only about two people. The meeting also brings together two families, with their elders, friends, stories, and expectations. The groom-to-be's family brings gifts chosen with care for the bride's parents and relatives. Their contents and the course of the day may vary from family to family, but the gesture expresses regard and the wish to build a bond.\n\nThe exchanges often combine ceremony and playfulness. People introduce themselves, joke, and sometimes leave the speaking to those appointed to guide the gathering. The ssenga, paternal aunts, may support the bride during this period by passing on advice and family guidance. Music, greetings, and laughter keep the occasion from becoming overly formal.\n\nBy the end, the Kwanjula leaves more than a memory of fine clothes or gifts set out in a row. It marks a threshold crossed together: before the wedding, two families have taken time to meet, recognize one another, and make room for a new relationship."
      },
      {
        title: { fr: "L'Imbalu, le rite de passage des Bagisu", en: "Imbalu, the Bagisu Rite of Passage" },
        fr: "Dans l'est de l'Ouganda, quand les tambours prennent de l'ampleur et que les chants répondent dans les rues, on sait que l'Imbalu approche. Chez les Bagisu, ce rite de circoncision accompagne le passage de jeunes garçons vers l'âge adulte et donne à toute la communauté une raison de se réunir.\n\nLes préparatifs peuvent commencer bien avant le rite lui-même. Les familles reçoivent, les proches encouragent les initiés, et les danses font circuler l'énergie de la fête. Les jeunes hommes, parfois couverts de farine et de cendre, avancent au son des tambours, entourés de parents, d'amis et de voisins.\n\nL'Imbalu demande du courage, et c'est une dimension importante de la manière dont il est vécu. Mais le courage n'est pas présenté comme une affaire solitaire : il se construit dans le regard des aînés, dans les encouragements de la famille et dans l'idée d'entrer avec sérieux dans de nouvelles responsabilités. Les pratiques et les attentes peuvent différer selon les familles et les générations.\n\nPour un visiteur, les tambours et les mouvements de foule sont ce que l'on remarque d'abord. Pour beaucoup de Bagisu, le souvenir le plus profond est aussi celui d'une présence collective : une communauté qui accompagne ses jeunes et leur rappelle que grandir, c'est apprendre à prendre sa place parmi les autres.",
        en: "In eastern Uganda, when the drums gather force and songs answer one another in the streets, people know that Imbalu is approaching. Among the Bagisu, this circumcision rite accompanies boys' passage into adulthood and gives the whole community a reason to come together.\n\nPreparations may begin long before the rite itself. Families receive visitors, relatives encourage the initiates, and dances carry the energy of the celebration. The young men, sometimes covered in flour and ash, move to the sound of drums, surrounded by parents, friends, and neighbours.\n\nImbalu calls for courage, and that is an important part of how it is experienced. Yet courage is not understood as a solitary matter: it is built through elders' presence, a family's encouragement, and the idea of seriously entering new responsibilities. Practices and expectations may differ between families and generations.\n\nFor a visitor, the drums and the moving crowds may be the first things noticed. For many Bagisu, the deeper memory is also one of collective presence: a community accompanying its young people and reminding them that growing up means learning to take one's place among others."
      },
      {
        title: { fr: "L'Empango, le tambour qui couronne un roi", en: "Empango, the Drum That Crowns a King" },
        fr: "Dans le royaume de Tooro, un tambour ne sert pas seulement à donner le rythme. L'Empango est lié à la royauté elle-même : il évoque la continuité du royaume et la dignité du roi, l'Omukama. Quand vient le temps de le célébrer, le son du tambour rassemble bien au-delà d'une simple cérémonie musicale.\n\nLa célébration de l'Empango marque traditionnellement l'anniversaire du couronnement de l'Omukama. À Fort Portal et dans les environs, les préparatifs font place aux tenues cérémonielles, aux danses, aux salutations et à la venue de personnes qui souhaitent prendre part à ce moment du calendrier culturel.\n\nLe tambour porte une valeur symbolique particulière. Il rappelle que le pouvoir royal, dans les royaumes traditionnels ougandais, est aussi entouré de mémoire, de protocoles et de responsabilités. Les détails de la cérémonie sont tenus avec soin par ceux qui en assurent la transmission; ils ne se réduisent pas à un spectacle pour visiteurs.\n\nÉcouter l'Empango, c'est donc entendre plus qu'une percussion. Dans la vibration qui traverse l'assemblée, il y a l'écho d'une institution ancienne qui continue de donner aux habitants de Tooro un langage pour célébrer leur histoire et leur appartenance.",
        en: "In the Kingdom of Tooro, a drum does more than keep time. Empango is bound to kingship itself: it evokes the continuity of the kingdom and the dignity of the king, the Omukama. When the time comes to celebrate it, the drum's sound gathers people for far more than a musical ceremony.\n\nThe Empango celebration traditionally marks the anniversary of the Omukama's coronation. In and around Fort Portal, preparations make room for ceremonial dress, dancing, greetings, and people coming to share this moment in the cultural calendar.\n\nThe drum carries a particular symbolic weight. It recalls that royal authority, in Uganda's traditional kingdoms, is also surrounded by memory, protocol, and responsibility. The ceremony's details are carefully held by those who pass them on; they cannot be reduced to a performance for visitors.\n\nListening to Empango, then, means hearing more than percussion. In the vibration moving through the gathering is the echo of an old institution that still gives people in Tooro a language for celebrating their history and belonging."
      },
      {
        title: { fr: "L'Empaako, le nom qui apaise", en: "Empaako, the Name That Soothes" },
        fr: "Dans les régions de Tooro et de Bunyoro, il arrive qu'une personne soit appelée par un nom qui n'est pas celui inscrit sur ses papiers. Cet empaako est un nom de respect et d'affection, employé pour saluer, apaiser une tension ou simplement rendre la parole plus douce.\n\nLe geste semble simple : appeler quelqu'un par son empaako, attendre la réponse, puis poursuivre la conversation. Pourtant, il rappelle que l'on peut s'adresser à l'autre avec attention, même au milieu d'un désaccord ou d'une journée pressée. Certaines familles transmettent ces usages dès l'enfance; d'autres les rencontrent surtout lors des cérémonies et des retrouvailles.\n\nLes empaako sont associés à un petit ensemble de noms traditionnels et à des formes de salutation partagées dans ces communautés. Ils ne remplacent pas les noms personnels ni toutes les façons ordinaires de se parler. Leur force tient plutôt à ce qu'ils ajoutent à une relation : une marque de reconnaissance qui ouvre un espace plus calme.\n\nPour un apprenant de langues, cette tradition est une belle leçon de nuance. Un nom peut faire plus que désigner quelqu'un. Prononcé au bon moment, avec respect, il peut rapprocher deux personnes et changer le ton de toute une conversation.",
        en: "In the Tooro and Bunyoro regions, a person may be called by a name that is not the one written on their documents. This empaako is a name of respect and affection, used to greet someone, ease a tension, or simply make speech gentler.\n\nThe gesture seems simple: call someone by their empaako, wait for the response, then continue the conversation. Yet it suggests that people can address one another with care, even during a disagreement or a hurried day. Some families pass these customs on from childhood; others encounter them mainly at ceremonies and reunions.\n\nEmpaako are associated with a small set of traditional names and shared forms of greeting in these communities. They do not replace personal names or every ordinary way of speaking. Their strength lies instead in what they add to a relationship: a mark of recognition that opens a calmer space.\n\nFor a language learner, this tradition offers a lovely lesson in nuance. A name can do more than identify someone. Spoken at the right moment, with respect, it can bring two people closer and change the tone of an entire conversation."
      },
      {
        title: { fr: "La Ssenga, gardienne des femmes baganda", en: "The Ssenga, a Guide for Baganda Women" },
        fr: "Dans beaucoup de familles baganda, la ssenga — la tante paternelle — est une présence que l'on écoute avec une attention particulière. Son rôle est souvent évoqué à l'approche d'un mariage, lorsque la future mariée reçoit des conseils sur la vie de couple, les relations familiales et la façon d'entrer dans une nouvelle étape.\n\nCes conversations se tiennent rarement comme un cours. Elles peuvent prendre la forme d'un moment à la maison, d'une préparation partagée ou d'un échange plus discret entre femmes de la famille. La ssenga transmet des repères, mais elle écoute aussi; son accompagnement dépend des personnes, des familles et de leur manière de faire vivre la tradition aujourd'hui.\n\nSon importance ne signifie pas que toutes les femmes baganda ont la même expérience, ni que les conseils d'une génération s'appliquent sans discussion à la suivante. Comme ailleurs, les attentes autour du mariage et de l'autonomie évoluent. La figure de la ssenga reste néanmoins une façon reconnue de prendre au sérieux la préparation affective et familiale d'une jeune femme.\n\nDans le tumulte d'une grande cérémonie, on ne voit pas toujours ce travail de transmission. Pourtant, derrière une mariée entourée des siens, il peut y avoir ces paroles patientes, ces questions posées sans jugement et cette idée simple : on n'entre pas seule dans une nouvelle vie.",
        en: "In many Baganda families, the ssenga—the paternal aunt—is a person whose words are heard with particular attention. Her role is often mentioned as a wedding approaches, when the bride-to-be receives guidance about married life, family relationships, and entering a new stage of life.\n\nThese conversations rarely take the form of a lesson. They may happen at home, during a shared preparation, or in a more private exchange among women in the family. The ssenga passes on guidance, but she also listens; her support depends on the people involved, their families, and the way they keep the tradition alive today.\n\nHer importance does not mean that all Baganda women have the same experience, or that one generation's advice applies to the next without discussion. As elsewhere, expectations around marriage and independence change. The figure of the ssenga nevertheless remains a recognized way of taking a young woman's emotional and family preparation seriously.\n\nIn the bustle of a large ceremony, this work of passing things on is not always visible. Yet behind a bride surrounded by her people, there may be patient words, questions asked without judgment, and one simple idea: no one enters a new life alone."
      },
      {
        title: { fr: "Okwalula Abalongo, la cérémonie des jumeaux", en: "Okwalula Abalongo, the Twins' Ceremony" },
        fr: "La naissance de jumeaux change le rythme d'une famille. Dans le Buganda, elle peut aussi appeler Okwalula Abalongo, une cérémonie qui reconnaît les jumeaux et rassemble les proches autour de leur arrivée. Les enfants ne sont pas seulement accueillis comme deux nouveau-nés : ils donnent lieu à une attention et à une joie particulières.\n\nLa famille prépare la rencontre, reçoit les visiteurs et partage un temps de célébration où chants, danses et gestes symboliques peuvent avoir leur place. Les formes exactes varient, car les familles ne vivent pas toutes la tradition de la même manière. Ce qui demeure, c'est le désir d'entourer les enfants et leurs parents d'une communauté présente.\n\nLa cérémonie rend aussi visible le réseau de parenté qui se met en mouvement autour d'eux. Aînés, voisins et amis viennent féliciter, aider ou simplement être là. Dans une vie quotidienne où les parents peuvent se sentir vite débordés, cette présence collective donne une forme concrète à la solidarité familiale.\n\nOkwalula Abalongo rappelle qu'une naissance peut être à la fois intime et partagée. Au milieu des voix, des rires et des salutations, les jumeaux commencent leur histoire dans un cercle plus large que leur foyer : celui des liens qui les accueilleront en grandissant.",
        en: "The birth of twins changes a family's rhythm. In Buganda, it may also call for Okwalula Abalongo, a ceremony that recognizes the twins and gathers relatives around their arrival. The children are not simply welcomed as two newborns: their birth receives particular attention and joy.\n\nThe family prepares for the gathering, welcomes visitors, and shares a time of celebration in which songs, dances, and symbolic gestures may have a place. The exact forms vary, because families do not all live the tradition in the same way. What remains is the wish to surround the children and their parents with a present community.\n\nThe ceremony also makes visible the network of kinship that begins moving around them. Elders, neighbours, and friends come to congratulate, help, or simply be there. In everyday life, when parents can quickly feel overwhelmed, this collective presence gives family solidarity a concrete shape.\n\nOkwalula Abalongo reminds us that a birth can be both intimate and shared. Among voices, laughter, and greetings, the twins begin their story in a circle wider than their home: the circle of bonds that will welcome them as they grow."
      },
      {
        title: { fr: "Okwabya Olumbe, les derniers rites funéraires", en: "Okwabya Olumbe, the Final Funeral Rites" },
        fr: "Après un décès, le silence d'une maison ne s'efface pas en un jour. Dans le Buganda, Okwabya Olumbe désigne les derniers rites funéraires, un temps organisé après les funérailles pour accompagner la fin du deuil et réunir de nouveau la famille autour de ce qui doit continuer.\n\nLes proches se rassemblent pour se souvenir de la personne disparue, accueillir ceux qui viennent partager leur peine et accomplir les gestes qui donnent à cette période une conclusion collective. C'est un moment chargé d'émotion, mais aussi de conversations pratiques : une famille doit souvent se réorganiser après la perte de l'un des siens.\n\nSelon les circonstances et les lignées, la cérémonie peut aussi permettre de reconnaître la personne appelée à reprendre certaines responsabilités familiales. Cette reconnaissance d'un héritier ne se limite pas aux biens. Elle parle de continuité, de devoirs envers les proches et de la nécessité de veiller sur ce qui a été confié par les générations précédentes.\n\nLe deuil ne disparaît pas parce qu'une cérémonie s'achève. Pourtant, Okwabya Olumbe offre un seuil : la famille peut quitter le temps des rites les plus intenses sans oublier, et avancer avec la mémoire de la personne disparue toujours présente parmi elle.",
        en: "After a death, the silence in a home does not disappear in a day. In Buganda, Okwabya Olumbe refers to the final funeral rites, a time arranged after the burial to accompany the close of mourning and bring the family together again around what must continue.\n\nRelatives gather to remember the person who has died, welcome those who come to share their grief, and carry out the gestures that give this period a collective conclusion. It is an emotional time, but also one for practical conversations: a family often has to reorganize after losing one of its own.\n\nDepending on the circumstances and lineage, the ceremony may also recognize the person called to take on certain family responsibilities. This recognition of an heir is not limited to property. It speaks of continuity, duties toward relatives, and the need to care for what previous generations have entrusted.\n\nGrief does not disappear because a ceremony ends. Yet Okwabya Olumbe offers a threshold: the family can leave the time of the most intense rites without forgetting, and move forward with the memory of the person who died still present among them."
      },
      {
        title: { fr: "L'Akiriket, le conseil des anciens karimojong", en: "Akiriket, the Karimojong Council of Elders" },
        fr: "Dans les plaines de Karamoja, les troupeaux rythment les journées autant que les saisons. On parle de pâturages, de pluie, de sécurité et des chemins à suivre. Au cœur de cette vie pastorale, l'Akiriket est le conseil des anciens karimojong : un lieu de parole où l'expérience a une valeur concrète pour la communauté.\n\nLes anciens y discutent des affaires qui touchent la vie collective et transmettent des connaissances façonnées par le territoire. Savoir lire les saisons, prendre soin du bétail, entretenir des relations entre familles ou apaiser un conflit ne relève pas seulement d'une règle écrite; ce sont aussi des savoirs qui se construisent en écoutant ceux qui ont vécu longtemps avec cette terre.\n\nL'Akiriket est lié à une société où les générations et les étapes de la vie comptent beaucoup. Les jeunes apprennent en observant, en participant et en entendant les récits des aînés. Les pratiques ne sont pas immobiles : comme toute communauté, les Karimojong vivent des changements et discutent de la façon de préserver ce qui leur importe.\n\nPour comprendre ce conseil, il faut imaginer plus qu'un cercle de vieillards assis à l'écart. Il faut entendre une mémoire en action, mise au service du présent : des voix qui cherchent à guider la communauté afin que le savoir, comme un troupeau confié aux siens, puisse continuer son chemin.",
        en: "On the plains of Karamoja, herds set the rhythm of days as much as the seasons do. People speak of grazing land, rain, safety, and the paths to follow. At the heart of this pastoral life, Akiriket is the Karimojong council of elders: a place of discussion where experience has practical value for the community.\n\nThere, elders discuss matters affecting collective life and pass on knowledge shaped by the land. Knowing how to read the seasons, care for livestock, maintain relationships between families, or ease a conflict is not only a matter of written rules; it is also knowledge built by listening to people who have lived with this land for a long time.\n\nAkiriket is connected to a society in which generations and stages of life matter deeply. Young people learn by observing, taking part, and hearing elders' stories. The practices are not fixed: like every community, the Karimojong live through change and discuss how to preserve what matters to them.\n\nTo understand this council, it helps to picture more than a circle of old men sitting apart. It is memory in action, serving the present: voices seeking to guide the community so that knowledge, like a herd entrusted to its people, can continue on its way."
      }
    ]
  },
  celebration: {
    name: { fr: "Célébration", en: "Celebration" },
    stories: [
      {
        title: { fr: "Le 9 octobre, jour de l'indépendance", en: "October 9th, Independence Day" },
        fr: "Le 9 octobre 1962, l'Ouganda accède à l'indépendance après des décennies de protectorat britannique. Chaque année, cette date est célébrée par des défilés, des discours officiels et des rassemblements dans tout le pays, souvent retransmis à la télévision nationale.\n\nPour beaucoup de familles, c'est aussi un jour plus simple : un jour férié pour se retrouver, cuisiner un bon repas, et parfois se souvenir des récits des grands-parents sur cette époque charnière. Le drapeau noir, jaune et rouge flotte un peu partout, rappelant que l'histoire du pays reste vivante dans le quotidien.",
        en: "On October 9, 1962, Uganda gained independence after decades as a British protectorate. Every year, the date is marked by parades, official speeches, and gatherings across the country, often broadcast on national television.\n\nFor many families, it's also a simpler day: a public holiday to gather, cook a good meal, and sometimes remember grandparents' stories about that pivotal time. The black, yellow, and red flag flies everywhere, a reminder that the country's history stays alive in everyday life."
      },
      {
        title: { fr: "Nyege Nyege, le festival qui fait danser le Nil", en: "Nyege Nyege, the Festival That Gets the Nile Dancing" },
        fr: "Depuis 2015, le festival Nyege Nyege rassemble chaque année des milliers de personnes sur les rives du Nil, près de Jinja. Le nom, emprunté au luganda, évoque une envie irrésistible de danser. C'est devenu l'un des rendez-vous incontournables de la musique électronique en Afrique de l'Est, mêlant artistes ougandais, est-africains et internationaux.\n\nPendant quatre jours, les scènes s'enchaînent au bord du fleuve, de jour comme de nuit. Le festival a mis en lumière une nouvelle génération de producteurs ougandais, et attire aujourd'hui des visiteurs venus du monde entier, curieux de découvrir cette scène musicale en pleine effervescence.",
        en: "Since 2015, the Nyege Nyege festival has gathered thousands of people each year on the banks of the Nile, near Jinja. The name, borrowed from Luganda, evokes an irresistible urge to dance. It has become one of East Africa's must-attend electronic music events, blending Ugandan, East African, and international artists.\n\nFor four days, stages run one after another along the riverbank, day and night. The festival has spotlighted a new generation of Ugandan producers, and today draws visitors from around the world, curious to discover this thriving music scene."
      }
    ]
  },
  biographie: {
    name: { fr: "Biographie", en: "Biography" },
    stories: [
      {
        title: { fr: "Idi Amin, le dictateur redouté", en: "Idi Amin, the Feared Dictator" },
        fr: "Idi Amin a dirigé l'Ouganda de 1971 à 1979, après un coup d'État militaire. Son règne reste associé à l'une des périodes les plus sombres de l'histoire du pays : répression violente, expulsion de la communauté asiatique d'Ouganda en 1972, et un climat de peur qui a poussé des milliers de personnes à l'exil.\n\nSon régime a pris fin en 1979, après une guerre avec la Tanzanie voisine. Amin est mort en exil en Arabie saoudite en 2003. Aujourd'hui encore, son nom reste un point de repère incontournable — et douloureux — pour comprendre l'histoire politique de l'Ouganda au vingtième siècle.",
        en: "Idi Amin ruled Uganda from 1971 to 1979, after a military coup. His rule remains linked to one of the darkest periods in the country's history: violent repression, the 1972 expulsion of Uganda's Asian community, and a climate of fear that pushed thousands into exile.\n\nHis regime ended in 1979, after a war with neighboring Tanzania. Amin died in exile in Saudi Arabia in 2003. Even today, his name remains an unavoidable — and painful — reference point for understanding Uganda's political history in the twentieth century."
      },
      {
        title: { fr: "Philly Lutaaya, la voix qui a donné un visage au sida", en: "Philly Lutaaya, the Voice That Gave AIDS a Face" },
        fr: "Philly Bongoley Lutaaya était l'une des plus grandes stars de la musique ougandaise dans les années 1980. En 1989, il devient la première personnalité publique ougandaise à annoncer publiquement être séropositif, à une époque où le sida était entouré de silence et de stigmatisation.\n\nPlutôt que de se retirer, il a passé ses derniers mois à parcourir le pays pour parler ouvertement de la maladie, encourager le dépistage et combattre la peur qui entourait le sujet. Il est mort en 1989, mais son courage a changé la façon dont l'Ouganda a abordé la crise du sida, contribuant à faire du pays un exemple précoce de réponse communautaire à l'épidémie.",
        en: "Philly Bongoley Lutaaya was one of Uganda's biggest music stars in the 1980s. In 1989, he became the first Ugandan public figure to openly announce he was HIV-positive, at a time when AIDS was surrounded by silence and stigma.\n\nRather than withdraw, he spent his final months traveling the country to speak openly about the disease, encourage testing, and fight the fear surrounding the subject. He died in 1989, but his courage changed how Uganda approached the AIDS crisis, helping make the country an early example of community response to the epidemic."
      }
    ]
  }
};


// Additional Culture stories retain the same bilingual modal, image-slot, and audio-safe structure.
const cultureStoryAdditions = {
  "celebration": [
    [
      "Noël en Ouganda",
      "Christmas in Uganda",
      "Quelques jours avant Noël, les gares routières de Kampala se remplissent de sacs, de paquets et de conversations pressées. Beaucoup partent vers leur village ou leur ville d'origine pour retrouver la famille. Dans certaines maisons, on prépare longtemps le repas; ailleurs, on achète ce que le budget permet. Une chèvre peut être abattue là où la famille en a l'habitude, tandis que d'autres choisissent le poulet, les haricots ou un plat plus modeste.\n\nLes offices de Noël donnent leur cadence à la journée pour les familles chrétiennes, puis viennent les visites, les salutations et les assiettes partagées. Il n'existe pas un seul Noël ougandais: les pratiques dépendent des confessions, des régions et des moyens. Ce qui revient souvent, c'est le désir de faire de la place à ceux qui rentrent et de ne pas laisser un proche manger seul.",
      "A few days before Christmas, Kampala's bus parks fill with bags, parcels, and hurried conversations. Many people travel to their home village or town to see family. Some households prepare a meal for days; others buy what their budget allows. A goat may be slaughtered where that is a family custom, while other tables hold chicken, beans, or something simpler.\n\nFor Christian families, Christmas services set the rhythm of the day, followed by visits, greetings, and shared plates. There is no single Ugandan Christmas: practices vary with faith, region, and means. What often returns is the wish to make room for people coming home and not let a relative eat alone."
    ],
    [
      "La journée de la libération — 26 janvier",
      "Liberation Day — 26 January",
      "Le 26 janvier est un jour férié qui rappelle l'entrée à Kampala de la National Resistance Army en 1986, à l'issue de la guerre de la brousse. Ce changement a mis fin au second gouvernement de Milton Obote, déjà renversé par un coup d'État en juillet 1985, et a ouvert la période de gouvernement de Yoweri Museveni.\n\nLes cérémonies officielles parlent de la victoire de 1986; pour d'autres Ougandais, la date renvoie aussi aux années de guerre, aux déplacements et aux pertes qui l'ont précédée. La retenir avec sérieux, c'est tenir ensemble ces deux réalités: un tournant institutionnel et une mémoire nationale qui ne se résume pas à une célébration.",
      "26 January is a public holiday marking the National Resistance Army's entry into Kampala in 1986, at the end of the bush war. The change ended Milton Obote's second government, which had already been overthrown in a July 1985 coup, and began Yoweri Museveni's period in office.\n\nOfficial ceremonies speak of the 1986 victory; for other Ugandans, the date also recalls the war years, displacement, and losses that came before it. Remembering it carefully means holding both realities: an institutional turning point and a national memory that cannot be reduced to celebration."
    ],
    [
      "Diwali chez les Ougandais d'origine indienne",
      "Diwali in Uganda's Indian-Ugandan Communities",
      "Quand les lampes s'allument pour Diwali, elles éclairent aussi une histoire ougandaise. Dans des familles hindoues, jaïnes, sikhes ou d'autres traditions indiennes, la fête peut réunir prières, vêtements soignés, douceurs préparées à la maison et visites entre proches. Les formes de la célébration ne sont pas les mêmes pour tous.\n\nDiwali appartient à la vie de Kampala, de Jinja et d'autres villes où des communautés indiennes-ougaindaises ont construit des familles, des commerces et des institutions. Après les ruptures provoquées par l'expulsion de 1972 et les retours qui ont suivi, la lumière de la fête peut porter une résonance particulière: celle de liens maintenus, renouvelés et partagés avec des voisins de plusieurs horizons.",
      "When lamps are lit for Diwali, they illuminate an Ugandan story too. In Hindu, Jain, Sikh, and other Indian families, the festival may bring together prayer, carefully chosen clothes, homemade sweets, and visits among relatives. Its forms are not the same for everyone.\n\nDiwali belongs to life in Kampala, Jinja, and other towns where Indian-Ugandan communities have built families, businesses, and institutions. After the disruption caused by the 1972 expulsion and the returns that followed, the festival's light can carry a particular resonance: ties kept, renewed, and shared with neighbours from many backgrounds."
    ],
    [
      "Le Kampala City Festival",
      "The Kampala City Festival",
      "Pendant le Kampala City Festival, des rues habituellement prises par les taxis et les motos deviennent une scène. La musique arrive de plusieurs directions, des danseurs et des groupes occupent les carrefours, et les habitants se déplacent en famille ou entre amis dans une ville qu'ils connaissent autrement.\n\nLancé par l'autorité municipale au cours des années 2010, le festival a trouvé sa place dans la vie culturelle moderne de Kampala, avec des éditions dont la forme et la fréquence ont varié. Plus qu'une carte postale de la capitale, il rappelle le goût de ses habitants pour la rue, le son, la mode et la rencontre — avec toute l'énergie, et parfois toute la densité, d'une grande ville.",
      "During the Kampala City Festival, streets usually claimed by taxis and motorbikes become a stage. Music arrives from several directions, dancers and groups take over intersections, and residents move through the city with family or friends in a different way.\n\nLaunched by the city authority in the 2010s, the festival found a place in Kampala's modern cultural life, although its format and frequency have varied by edition. More than a postcard of the capital, it reflects residents' appetite for streets, sound, style, and meeting one another—with all the energy, and sometimes the density, of a large city."
    ]
  ],
  "biographie": [
    [
      "Yoweri Museveni, le président de la brousse",
      "Yoweri Museveni, the Bush-War President",
      "Yoweri Museveni s'est fait connaître dans la politique ougandaise au temps des bouleversements qui ont suivi l'indépendance. Après avoir été ministre sous Milton Obote, il a fondé le mouvement qui devint la National Resistance Army et a mené la guérilla de 1981 à 1986, surtout dans le centre du pays.\n\nLorsque ses forces sont entrées à Kampala en janvier 1986, Museveni est devenu président. Sa présidence, qui se poursuit depuis lors, est jugée de façons très différentes selon les expériences et les convictions. Les faits essentiels restent ceux d'un dirigeant arrivé au pouvoir par une guerre et placé depuis longtemps au centre de la vie politique nationale.",
      "Yoweri Museveni became known in Ugandan politics during the upheavals after independence. After serving as a minister under Milton Obote, he founded the movement that became the National Resistance Army and led the 1981–86 guerrilla war, mainly in central Uganda.\n\nWhen his forces entered Kampala in January 1986, Museveni became president. His presidency, which has continued since then, is assessed very differently according to experience and conviction. The essential facts remain those of a leader who came to power through war and has long stood at the centre of national political life."
    ],
    [
      "Milton Obote, le père déchu de l'indépendance",
      "Milton Obote, the Fallen Father of Independence",
      "Milton Obote a conduit le Uganda People's Congress dans les années qui ont mené à l'indépendance de 1962. Il fut le premier Premier ministre du pays, puis président après la crise constitutionnelle de 1966. Son premier gouvernement a pris fin quand Idi Amin l'a renversé en janvier 1971.\n\nObote est revenu au pouvoir après la chute d'Amin en 1979 et a gagné l'élection de 1980, un scrutin dont l'équité reste contestée dans l'histoire ougandaise. Son second gouvernement a été renversé en 1985. Il a vécu en exil jusqu'à sa mort en 2005; son héritage demeure lié à l'indépendance autant qu'aux crises politiques qui ont suivi.",
      "Milton Obote led the Uganda People's Congress during the years leading to independence in 1962. He became the country's first prime minister, then president after the 1966 constitutional crisis. His first government ended when Idi Amin overthrew him in January 1971.\n\nObote returned to power after Amin's fall in 1979 and won the 1980 election, whose fairness remains contested in Ugandan history. His second government was overthrown in 1985. He lived in exile until his death in 2005; his legacy is tied both to independence and to the political crises that followed."
    ],
    [
      "Winnie Byanyima, une voix ougandaise à l'ONU",
      "Winnie Byanyima, a Ugandan Voice at the UN",
      "Née à Mbarara, Winnie Byanyima a étudié l'ingénierie en Ouganda puis au Royaume-Uni. Elle a participé au mouvement de résistance des années 1980 avant de siéger au Parlement ougandais dans les années 1990, où elle s'est notamment engagée sur les droits des femmes et les questions de gouvernance.\n\nSon parcours s'est ensuite déplacé vers le travail international: responsabilités au sein d'organisations de développement, direction d'Oxfam International, puis nomination à la tête de l'ONUSIDA en 2019. Cette trajectoire ne résume pas à elle seule l'Ouganda, mais elle montre comment une expérience politique nationale peut devenir une parole entendue dans les débats mondiaux sur les inégalités, le développement et la santé.",
      "Born in Mbarara, Winnie Byanyima studied engineering in Uganda and the United Kingdom. She took part in the resistance movement of the 1980s before serving in Uganda's Parliament in the 1990s, where she worked in particular on women's rights and governance.\n\nHer career then moved into international work: leadership roles in development organisations, the executive directorship of Oxfam International, and appointment as head of UNAIDS in 2019. Her path does not stand for Uganda as a whole, but it shows how national political experience can become a voice in global debates about inequality, development, and health."
    ],
    [
      "Stephen Kiprotich, le marathonien qui a surpris le monde",
      "Stephen Kiprotich, the Marathon Runner Who Surprised the World",
      "Stephen Kiprotich vient de l'est de l'Ouganda, une région où la course de fond fait partie du paysage sportif. Il a progressé pas à pas vers le marathon, un sport où la patience compte autant que l'allure: des années d'entraînement, des courses imparfaites et l'habitude de tenir quand les autres accélèrent.\n\nAux Jeux olympiques de Londres en 2012, il a remporté le marathon et offert à l'Ouganda sa première médaille d'or olympique depuis 1972. L'arrivée a surpris beaucoup d'observateurs; pour les Ougandais, elle a surtout donné un visage et une histoire à une victoire attendue depuis longtemps. Le lendemain, la distance de 42,195 kilomètres semblait un peu moins abstraite.",
      "Stephen Kiprotich comes from eastern Uganda, a region where distance running is part of the sporting landscape. He worked his way toward the marathon, a discipline in which patience matters as much as pace: years of training, imperfect races, and the habit of holding on when others accelerate.\n\nAt the London Olympics in 2012, he won the marathon and gave Uganda its first Olympic gold medal since 1972. The finish surprised many observers; for Ugandans, it above all gave a face and a story to a victory long awaited. The next day, 42.195 kilometres felt a little less abstract."
    ]
  ],
  "coutumes": [
    [
      "L'art de refuser sans dire non",
      "The Art of Saying No Without Saying No",
      "Une réponse comme « je vais voir » ou « peut-être plus tard » ne ferme pas toujours une porte; elle peut aussi chercher à éviter une gêne. Dans certaines conversations ougandaises, surtout lorsqu'il y a un écart d'âge ou de statut, une hésitation ou une proposition différente peut être une façon polie de refuser sans embarrasser l'autre.\n\nCe n'est ni une règle universelle ni un code à déchiffrer seul. Les personnes, générations, langues et milieux communiquent différemment. Le plus sûr est d'écouter le ton, de laisser une sortie honorable et de demander gentiment si une réponse claire est nécessaire. La politesse peut parfois se trouver dans l'espace laissé entre les mots.",
      "An answer such as “I will see” or “perhaps later” does not always leave a door open; it can also avoid embarrassment. In some Ugandan conversations, especially where age or status differs, hesitation or an alternative suggestion can be a polite way of declining without putting someone on the spot.\n\nThis is neither a universal rule nor a code to decode alone. People, generations, languages, and settings communicate differently. The safest approach is to listen to the tone, leave an honourable way out, and gently ask if a clear answer is needed. Courtesy can sometimes live in the space between words."
    ],
    [
      "Le temps social, à l'africaine",
      "Social Time in Uganda",
      "Un rendez-vous à l'hôpital, un examen, un vol ou une réunion de travail n'admettent pas la même souplesse qu'une visite entre proches. À Kampala, il faut aussi compter avec les embouteillages, les pluies soudaines et un transport qui ne se laisse pas toujours prévoir. Dire que les Ougandais seraient « toujours en retard » efface cette réalité.\n\nDans un cadre social, une conversation inattendue ou une obligation familiale peut justement mériter qu'on lui donne du temps. Cela ne signifie pas que la ponctualité n'existe pas: elle compte souvent beaucoup au travail et dans les services. La bonne question n'est pas « quelle heure africaine? », mais « quel est le contexte, et qu'attend cette personne de moi? ».",
      "A hospital appointment, an exam, a flight, or a work meeting does not allow the same flexibility as a visit among relatives. In Kampala, traffic, sudden rain, and unpredictable transport also have to be counted on. Saying Ugandans are “always late” erases that reality.\n\nIn a social setting, an unexpected conversation or family obligation may be worth giving time to. That does not mean punctuality does not exist: it often matters greatly at work and in services. The useful question is not “what is African time?” but “what is the setting, and what does this person expect of me?”"
    ],
    [
      "La tenue vestimentaire et le respect",
      "Dress and Respect",
      "Une même tenue ne raconte pas la même chose partout. À l'église ou lors d'une cérémonie, beaucoup choisissent des vêtements plus couvrants ou plus formels pour marquer le respect du lieu et des aînés. Au bureau, les habitudes de l'organisation comptent; dans un village, une visite officielle peut appeler une tenue différente de celle portée chaque jour.\n\nKampala, elle, est aussi faite de jeans, de baskets, de créateurs et d'une jeunesse qui invente ses codes. Il n'y a pas de dress code ougandais unique. Observer les gens, demander avant une cérémonie et éviter de confondre sobriété avec jugement permettent de s'habiller avec attention sans prétendre connaître toutes les règles.",
      "The same outfit does not say the same thing everywhere. At church or a ceremony, many people choose more covering or formal clothing to mark respect for the place and for elders. In an office, the organisation's habits matter; in a village, an official visit may call for different clothes from everyday wear.\n\nKampala is also made of jeans, trainers, designers, and young people creating their own codes. There is no single Ugandan dress code. Watching what people do, asking before a ceremony, and not confusing modesty with judgment make it possible to dress thoughtfully without claiming to know every rule."
    ],
    [
      "Offrir et recevoir, l'étiquette du cadeau",
      "Giving and Receiving: Gift Etiquette",
      "Arriver chez quelqu'un avec du pain, des fruits, une boisson ou quelque chose pour les enfants peut être une attention bienvenue. Le cadeau n'a pas besoin d'être grand pour dire: « je suis heureux d'être reçu ». Dans d'autres familles, on vient surtout avec son temps et ses salutations; l'occasion guide le geste.\n\nOn peut tendre le présent avec les deux mains ou avec une parole simple, sans en faire trop. Il arrive que l'hôte le mette de côté avant de l'ouvrir, parce qu'il accueille d'abord la personne. Là encore, les habitudes varient. Ce qui compte le plus n'est généralement pas le prix, mais la générosité et le soin d'avoir pensé à la maison que l'on visite.",
      "Arriving at someone's home with bread, fruit, a drink, or something for the children can be a welcome gesture. A gift need not be large to say, “I am glad to be received.” In other families, people mainly bring their time and greetings; the occasion guides the gesture.\n\nThe present can be offered with both hands or with a simple word, without making too much of it. A host may set it aside before opening it because welcoming the person comes first. Here too, habits vary. What usually matters most is not the price but generosity and the care of having thought about the home being visited."
    ]
  ],
  "histoire": [
    [
      "La guerre de la brousse (1981–1986)",
      "The Bush War (1981–1986)",
      "La guerre de la brousse a commencé après l'élection de 1980, dont le résultat fut vivement contesté. La National Resistance Army de Yoweri Museveni a combattu le gouvernement de Milton Obote, principalement dans la région du Luwero; d'autres groupes armés et les forces de l'État faisaient aussi partie d'un conflit complexe.\n\nLes civils ont subi violences, insécurité et déplacements, et les responsabilités exactes de certains épisodes restent discutées par les historiens et les survivants. Après le coup d'État de 1985 contre Obote, la NRA a poursuivi son avance et est entrée à Kampala en janvier 1986. La fin des combats dans la capitale n'a pas effacé les blessures de ces années.",
      "The bush war began after the 1980 election, whose result was fiercely disputed. Yoweri Museveni's National Resistance Army fought Milton Obote's government, mainly in the Luwero region; other armed groups and state forces were also part of a complex conflict.\n\nCivilians endured violence, insecurity, and displacement, and the precise responsibility for some episodes remains debated by historians and survivors. After the 1985 coup against Obote, the NRA continued its advance and entered Kampala in January 1986. The end of fighting in the capital did not erase the wounds of those years."
    ],
    [
      "L'expulsion des Asiatiques en 1972",
      "The 1972 Expulsion of Asians",
      "En août 1972, Idi Amin a ordonné l'expulsion de la plupart des Asiatiques d'Ouganda, leur donnant un délai très court pour partir. Beaucoup de ces familles vivaient dans le pays depuis des générations et tenaient des commerces, des ateliers ou des entreprises; elles ont dû quitter des maisons, des réseaux et souvent une grande part de leurs biens.\n\nLes commerces et propriétés furent placés sous le contrôle de l'État ou redistribués, avec des conséquences économiques durables. Après la chute d'Amin, des gouvernements ougandais ont encouragé des retours et la restitution ou l'indemnisation de certains biens. L'événement reste une histoire de perte humaine, de rupture citoyenne et de reconstruction, pas seulement une décision administrative.",
      "In August 1972, Idi Amin ordered the expulsion of most Asians from Uganda, giving them very little time to leave. Many of these families had lived in the country for generations and ran shops, workshops, or companies; they had to leave homes, networks, and often much of their property behind.\n\nBusinesses and properties were taken over by the state or redistributed, with lasting economic consequences. After Amin's fall, Ugandan governments encouraged returns and the restitution or compensation of some property. The event remains a story of human loss, broken citizenship, and rebuilding, not merely an administrative decision."
    ],
    [
      "La guerre contre la LRA",
      "The War Against the LRA",
      "Pendant près de deux décennies, le nord de l'Ouganda a vécu sous la menace du Lord's Resistance Army, groupe armé dirigé par Joseph Kony. Le conflit ne peut pas se raconter par un seul nom: il a pris place dans l'après-guerre du nord, a impliqué les forces de l'État et a profondément bouleversé la vie des communautés acholi et de leurs voisins.\n\nDes civils ont été déplacés dans des camps, des enfants ont été enlevés, et des familles ont vécu longtemps avec l'incertitude. À partir du milieu des années 2000, la LRA a largement cessé d'opérer en Ouganda, même si ses conséquences sociales et mémorielles demeurent. Le retour dans les villages a demandé bien plus que la fin des combats.",
      "For nearly two decades, northern Uganda lived under the threat of the Lord's Resistance Army, the armed group led by Joseph Kony. The conflict cannot be told through one name alone: it grew out of the north's post-war context, involved state forces, and deeply disrupted the lives of Acholi communities and their neighbours.\n\nCivilians were displaced into camps, children were abducted, and families lived with uncertainty for years. From the mid-2000s, the LRA largely stopped operating in Uganda, though its social and memorial consequences remain. Returning to villages required far more than the end of fighting."
    ],
    [
      "Le retour des royaumes en 1993",
      "The Return of the Kingdoms in 1993",
      "En 1967, les royaumes traditionnels ougandais avaient été abolis dans le cadre d'une nouvelle Constitution. En 1993, ils ont été restaurés, notamment le Buganda, le Bunyoro, le Tooro et le Busoga. Pour beaucoup, le retour des cérémonies, des palais et des titres a remis en lumière des mémoires longtemps mises à l'écart.\n\nCes institutions ne remplacent pas le gouvernement élu de la République et n'exercent pas de pouvoir politique constitutionnel. Leur rôle est culturel et traditionnel, même si leur présence peut compter dans les débats publics. La restauration a ainsi créé un équilibre particulier: l'État moderne d'un côté, des autorités de mémoire et d'appartenance de l'autre.",
      "In 1967, Uganda's traditional kingdoms were abolished under a new Constitution. In 1993 they were restored, including Buganda, Bunyoro, Tooro, and Busoga. For many people, the return of ceremonies, palaces, and titles brought memories long pushed aside back into view.\n\nThese institutions do not replace the Republic's elected government and hold no constitutional political power. Their role is cultural and traditional, though their presence can matter in public debate. The restoration created a particular balance: the modern state on one side, authorities of memory and belonging on the other."
    ]
  ],
  "geographie": [
    [
      "Le lac Albert, pétrole et frontière",
      "Lake Albert: Oil and Border",
      "Le lac Albert s'étire entre l'Ouganda et la République démocratique du Congo. Sur ses rives, les pirogues partent tôt, les filets sèchent et les marchés dépendent du poisson comme des passages entre villages. La frontière est visible sur une carte, mais le lac est aussi un espace vécu par des communautés qui se connaissent et commercent.\n\nLes découvertes de pétrole dans le bassin Albertin ont donné à la région une importance nouvelle. Elles apportent promesses d'emplois et d'infrastructures, mais aussi questions foncières, environnementales et transfrontalières. Réduire le lac au pétrole ferait oublier l'essentiel: avant les puits et les pipelines, il nourrissait déjà des vies et organisait un territoire sensible.",
      "Lake Albert stretches between Uganda and the Democratic Republic of Congo. Along its shores, canoes leave early, nets dry, and markets depend on fish as well as the movement between villages. The border is visible on a map, but the lake is also a lived space for communities that know and trade with one another.\n\nOil discoveries in the Albertine Graben gave the region new importance. They bring promises of jobs and infrastructure, but also questions of land, environment, and cross-border relations. Reducing the lake to oil would miss the point: before wells and pipelines, it already sustained lives and shaped a sensitive territory."
    ],
    [
      "Les plaines arides de Karamoja",
      "Karamoja's Dry Plains",
      "Dans le nord-est de l'Ouganda, Karamoja ne garde jamais tout à fait le même visage. Après les pluies, l'herbe reprend, les pistes changent et les troupeaux trouvent d'autres parcours; pendant la saison sèche, l'eau et les pâturages demandent une attention constante. Cette terre semi-aride oblige à lire les saisons avec précision.\n\nLe bétail a une place importante dans de nombreuses familles karimojong, mais il ne résume ni les personnes ni la région. Les communautés vivent aussi de culture, de commerce, d'école et de liens urbains, tout en faisant face aux sécheresses et aux changements économiques. Regarder Karamoja sans stéréotype, c'est voir un paysage exigeant et des savoirs patients pour y vivre.",
      "In north-eastern Uganda, Karamoja never keeps exactly the same face. After rain, grass returns, tracks change, and herds find different routes; in the dry season, water and grazing demand constant attention. This semi-arid land requires reading the seasons closely.\n\nLivestock has an important place in many Karimojong families, but it does not sum up either the people or the region. Communities also farm, trade, attend school, and keep urban ties, while facing droughts and economic change. Looking at Karamoja without stereotype means seeing a demanding landscape and the patient knowledge needed to live there."
    ],
    [
      "La forêt de Mabira",
      "Mabira Forest",
      "Sur la route entre Kampala et Jinja, la forêt de Mabira arrive comme un changement de température et de couleur. Sa canopée de forêt tropicale abrite oiseaux, primates, insectes et plantes, tandis que les villages voisins vivent avec ses lisières et les ressources qu'elles offrent.\n\nSon importance ne tient pas à un slogan. Les arbres retiennent de l'humidité, protègent des sols et participent aux cycles de l'eau dans un corridor très fréquenté. La forêt a aussi été au cœur de débats sur la conservation et l'usage des terres. La traverser, c'est comprendre qu'un espace vert près d'une grande route est à la fois un écosystème et une responsabilité partagée.",
      "On the road between Kampala and Jinja, Mabira Forest arrives like a change in temperature and colour. Its tropical canopy shelters birds, primates, insects, and plants, while nearby villages live with its edges and the resources they offer.\n\nIts importance is not a slogan. Trees hold moisture, protect soils, and contribute to water cycles in a heavily travelled corridor. The forest has also stood at the centre of debates about conservation and land use. Passing through it shows that green space beside a major road is both an ecosystem and a shared responsibility."
    ],
    [
      "Les volcans de Mgahinga et les singes dorés",
      "Mgahinga's Volcanoes and Golden Monkeys",
      "À l'extrême sud-ouest, Mgahinga est un pays de pentes, de brume et de trois volcans des Virunga: Muhabura, Gahinga et Sabyinyo. Le sol volcanique, les bambous et les forêts de montagne changent avec l'altitude; le paysage paraît immobile, mais il est plein de mouvements discrets.\n\nLes singes dorés vivent dans les zones de bambous et font partie des espèces protégées du parc. Leur conservation concerne aussi les communautés autour de Mgahinga, pour lesquelles la terre, le travail et l'accès aux ressources sont des réalités quotidiennes. Protéger ces animaux ne consiste pas seulement à les regarder: c'est chercher une cohabitation durable dans un territoire habité.",
      "In the far south-west, Mgahinga is a country of slopes, mist, and three Virunga volcanoes: Muhabura, Gahinga, and Sabyinyo. Volcanic soil, bamboo, and montane forest change with altitude; the landscape may appear still, but it is full of quiet movement.\n\nGolden monkeys live in the bamboo zones and are among the park's protected species. Their conservation also concerns communities around Mgahinga, for whom land, work, and access to resources are daily realities. Protecting these animals is not simply about watching them: it means seeking durable coexistence in an inhabited territory."
    ]
  ],
  "gastronomie": [
    [
      "Le tonto et le malwa",
      "Tonto and Malwa",
      "Le tonto commence avec les bananes mûres, laissées à fermenter avant d'être filtrées; le malwa est une boisson de millet, souvent préparée et partagée autour d'une grande jarre. Les recettes, les noms et les gestes changent selon les régions et les familles, mais les deux boissons racontent une manière de transformer ce que donne la terre en moment collectif.\n\nElles peuvent apparaître lors d'une visite, d'une cérémonie ou d'une conversation qui prend son temps. Beaucoup d'Ougandais ne boivent pas d'alcool, et personne ne devrait être pressé de participer. Leur intérêt culturel tient moins au degré d'alcool qu'à ce qu'elles peuvent accompagner: l'accueil, la parole, la mémoire et le fait d'être ensemble.",
      "Tonto begins with ripe bananas, left to ferment and then filtered; malwa is a millet brew, often prepared and shared around a large pot. Recipes, names, and gestures vary by region and family, but both drinks tell of turning what the land provides into a collective moment.\n\nThey may appear during a visit, a ceremony, or a conversation that takes its time. Many Ugandans do not drink alcohol, and nobody should be pressed to join in. Their cultural interest lies less in their alcohol content than in what they may accompany: welcome, conversation, memory, and being together."
    ],
    [
      "Le poisson du lac Victoria",
      "Fish from Lake Victoria",
      "Au bord du lac Victoria, le poisson commence avant l'assiette: dans le départ des bateaux, le tri des prises, la fumée qui monte des séchoirs et les mains qui négocient au marché. Tilapia et perche du Nil circulent frais, frits, fumés ou séchés, selon la distance à parcourir et le repas à préparer.\n\nPour une famille, le poisson peut être un déjeuner simple avec du posho ou du matooke; pour une communauté de pêche, c'est aussi un revenu soumis aux saisons, aux prix et à l'état du lac. Goûter un poisson du Victoria, c'est donc goûter une économie et un quotidien, avec leurs savoir-faire autant qu'avec leurs fragilités.",
      "On Lake Victoria's shore, fish begins before the plate: with boats leaving, catches being sorted, smoke rising from drying racks, and hands negotiating at market. Tilapia and Nile perch travel fresh, fried, smoked, or dried, depending on distance and the meal to be made.\n\nFor a family, fish may be a simple lunch with posho or matooke; for a fishing community, it is also an income subject to seasons, prices, and the condition of the lake. Tasting fish from Victoria means tasting an economy and a daily life, with their skills as well as their vulnerabilities."
    ],
    [
      "Les nsenene, sauterelles grillées",
      "Nsenene: Roasted Grasshoppers",
      "Quand les nsenene arrivent avec les saisons de pluie, on les attend dans certaines régions avec une attention presque joyeuse. Des vendeurs les proposent dans les rues et les marchés; à la maison, on les nettoie, puis on les fait revenir jusqu'à ce qu'elles deviennent croustillantes, parfois avec un peu d'oignon ou de sel.\n\nCe ne sont pas une curiosité posée sur une assiette pour surprendre quelqu'un. Pour ceux qui les apprécient, les nsenene sont un aliment saisonnier recherché, lié à l'abondance brève d'un moment de l'année et aux souvenirs de marché. Comme tout goût, il se transmet, se discute et ne s'impose pas.",
      "When nsenene arrive with the rainy seasons, they are awaited in some regions with almost cheerful attention. Vendors sell them in streets and markets; at home, they are cleaned and fried until crisp, sometimes with a little onion or salt.\n\nThey are not a curiosity placed on a plate to surprise someone. For people who enjoy them, nsenene are a prized seasonal food, tied to the brief abundance of a time of year and to market memories. Like every taste, it is passed on, discussed, and never imposed."
    ],
    [
      "Le petit-déjeuner ougandais",
      "Ugandan Breakfast",
      "Le matin, Kampala sent parfois le chai avant même que la circulation soit bien lancée. Sur un stand, un chapati se gonfle sur la plaque; à la maison, une casserole de katogo attend peut-être la famille. Ailleurs, le petit-déjeuner se résume à un thé et du pain, ou il est repoussé par un trajet, une classe ou une journée de travail.\n\nIl n'y a pas un menu qui conviendrait à tous. Le budget, la région, le temps disponible et les habitudes de la maison comptent autant que les recettes. Mais un thé chaud, un chapati roulé ou une assiette de katogo peuvent donner au matin ce petit moment où l'on reprend des forces avant de repartir dans la ville.",
      "In the morning, Kampala can smell of chai before traffic is fully under way. At a stall, a chapati puffs up on the griddle; at home, a pot of katogo may be waiting for the family. Elsewhere, breakfast is tea and bread, or is postponed by a journey, class, or workday.\n\nThere is no single menu for everyone. Budget, region, available time, and household habits matter as much as recipes. Yet hot tea, a rolled chapati, or a plate of katogo can give the morning that small moment to regain strength before heading back into the city."
    ]
  ]
};
const cultureStoriesAlreadyPresent = {
  "celebration": [
    [
      "Eid, les retrouvailles après le jeûne",
      "Eid: Gathering After the Fast",
      "À la fin du Ramadan, les familles musulmanes se retrouvent pour l'Eid al-Fitr. Après la prière, les salutations se prolongent, les enfants reçoivent parfois de petits présents et les plats circulent entre maisons. Les façons de célébrer varient selon les familles et les communautés, mais l'hospitalité donne souvent le ton de la journée.\n\nDans les quartiers de Kampala comme dans d'autres villes, l'Eid rappelle que le calendrier ougandais est tissé de fêtes religieuses différentes. Pour les voisins invités à partager un repas, c'est souvent une occasion simple de faire connaissance autrement.",
      "At the end of Ramadan, Muslim families gather for Eid al-Fitr. After prayer, greetings take their time, children may receive small gifts, and dishes travel between homes. Celebrations vary by family and community, but hospitality often sets the day's tone.\n\nIn Kampala neighbourhoods and elsewhere, Eid shows that Uganda's calendar is woven from different religious celebrations. For neighbours invited to share a meal, it is often a simple chance to know one another differently."
    ],
    [
      "Le pèlerinage de Namugongo",
      "The Namugongo Pilgrimage",
      "À l'approche du 3 juin, les routes vers Namugongo accueillent des pèlerins venus d'Ouganda et d'au-delà. Certains marchent plusieurs jours; d'autres arrivent en groupe, portant leurs intentions, leurs prières et parfois les souvenirs d'un proche.\n\nLe sanctuaire commémore les martyrs chrétiens de la fin du XIXe siècle. La foule, les chants et les services donnent au lieu une intensité particulière, mais le pèlerinage reste avant tout un acte de foi pour ceux qui le font.",
      "As 3 June approaches, roads to Namugongo receive pilgrims from Uganda and beyond. Some walk for several days; others arrive in groups, carrying intentions, prayers, and sometimes the memory of a loved one.\n\nThe shrine commemorates Christian martyrs of the late nineteenth century. The crowd, songs, and services give the place a particular intensity, but for those making the journey, pilgrimage remains above all an act of faith."
    ]
  ],
  "biographie": [
    [
      "Bobi Wine, de la scène à la politique",
      "Bobi Wine: From Stage to Politics",
      "Robert Kyagulanyi Ssentamu s'est d'abord fait connaître sous le nom de Bobi Wine, avec une musique populaire qui parlait de la vie quotidienne et de la ville. Élu député de Kyadondo East en 2017, il est ensuite devenu l'une des figures les plus visibles de l'opposition ougandaise.\n\nSon passage de la scène à la politique a suscité un soutien important et de fortes controverses. Raconter son parcours exige de distinguer son œuvre artistique, son activité politique et les débats toujours vifs qui l'entourent.",
      "Robert Kyagulanyi Ssentamu first became known as Bobi Wine, with popular music about everyday life and the city. Elected MP for Kyadondo East in 2017, he later became one of Uganda's most visible opposition figures.\n\nHis move from the stage to politics has drawn significant support and intense controversy. Telling his story requires distinguishing his artistic work, his political activity, and the continuing debates around him."
    ],
    [
      "Kabaka Mutesa I, un roi dans un monde qui change",
      "Kabaka Mutesa I: A King in a Changing World",
      "Mutesa I régna sur le Buganda dans la seconde moitié du XIXe siècle, lorsque commerçants, missionnaires et représentants de puissances étrangères arrivaient dans la région des Grands Lacs. Il a cherché à préserver l'autorité de son royaume tout en composant avec ces nouvelles présences.\n\nSon règne est souvent raconté comme celui d'un souverain habile, mais les sources et les interprétations ne disent pas tout d'une seule voix. Il demeure une figure centrale pour comprendre le Buganda avant la domination coloniale.",
      "Mutesa I ruled Buganda in the second half of the nineteenth century, when traders, missionaries, and representatives of foreign powers were arriving in the Great Lakes region. He sought to preserve his kingdom's authority while dealing with these new presences.\n\nHis reign is often described as that of a skilled ruler, but sources and interpretations do not speak with one voice. He remains central to understanding Buganda before colonial rule."
    ]
  ],
  "coutumes": [
    [
      "À table, le respect se remarque",
      "Respect at the Table",
      "Un repas partagé commence souvent par une invitation insistante à se servir. Dans certaines familles, on attend les aînés ou les invités avant de commencer; dans d'autres, le service est plus décontracté. Observer le rythme de la maison est un meilleur guide qu'une règle apprise par cœur.\n\nRemercier, ne pas gaspiller et reconnaître le travail de la personne qui a préparé le repas comptent beaucoup. La table est aussi un lieu de conversation: on y nourrit le corps, mais l'on y entretient les liens.",
      "A shared meal often begins with a warm insistence that you help yourself. In some families, elders or guests are waited for before eating; in others, service is more relaxed. Watching the household's rhythm is a better guide than a memorised rule.\n\nThanking people, not wasting food, and recognising the work of the person who cooked all matter. The table is also a place for conversation: it feeds the body and keeps relationships alive."
    ],
    [
      "Les gestes parlent aussi",
      "Gestures Speak Too",
      "Un geste peut aider à montrer le respect: une poignée de main attentive, le fait de donner ou recevoir avec la main droite, ou parfois avec les deux mains. Mais les habitudes changent d'une famille, d'une région et d'une génération à l'autre.\n\nPlutôt que d'imiter mécaniquement, mieux vaut regarder, demander et accepter d'apprendre. Un sourire et une attention réelle évitent plus de maladresses qu'un manuel de gestes.",
      "A gesture can help show respect: a thoughtful handshake, giving or receiving with the right hand, or sometimes with both hands. But habits change from family to family, region to region, and generation to generation.\n\nRather than copying mechanically, it is better to watch, ask, and be willing to learn. A smile and genuine attention prevent more awkwardness than a handbook of gestures."
    ]
  ],
  "histoire": [
    [
      "Le chemin vers l'indépendance",
      "The Road to Independence",
      "L'indépendance du 9 octobre 1962 n'a pas été un matin isolé. Elle a été précédée de débats sur la représentation, les royaumes, les partis et la forme que prendrait le nouvel État après le protectorat britannique.\n\nLes négociations ont produit des compromis fragiles, mais elles ont aussi donné à l'Ouganda son premier gouvernement indépendant. Comprendre ce chemin aide à voir pourquoi les questions d'appartenance et de pouvoir ont continué à compter après 1962.",
      "Independence on 9 October 1962 was not an isolated morning. It was preceded by debates over representation, kingdoms, parties, and the shape the new state would take after the British protectorate.\n\nNegotiations produced fragile compromises, but they also gave Uganda its first independent government. Understanding this path helps explain why questions of belonging and power continued to matter after 1962."
    ],
    [
      "La crise de 1966",
      "The 1966 Crisis",
      "En 1966, un conflit entre le Premier ministre Milton Obote et le Kabaka de Buganda, Edward Mutesa II, alors président cérémoniel, a débouché sur une crise ouverte. L'armée a attaqué le palais de Mengo; Mutesa II s'est enfui en exil.\n\nLa Constitution fut ensuite suspendue et une nouvelle Constitution renforça la présidence, avant l'abolition des royaumes l'année suivante. Ces événements restent un point de rupture majeur entre l'État central et le Buganda.",
      "In 1966, conflict between Prime Minister Milton Obote and Buganda's Kabaka, Edward Mutesa II, then ceremonial president, led to an open crisis. The army attacked the Mengo palace, and Mutesa II fled into exile.\n\nThe Constitution was then suspended and a new one strengthened the presidency, before the kingdoms were abolished the following year. These events remain a major rupture between the central state and Buganda."
    ]
  ],
  "geographie": [
    [
      "Le parc national Queen Elizabeth",
      "Queen Elizabeth National Park",
      "Entre les lacs Edward et George, le parc Queen Elizabeth rassemble savanes, forêts et le canal de Kazinga. Les éléphants, les buffles, les oiseaux et les pêcheurs voisins partagent un paysage où la conservation n'est jamais séparée de la vie humaine.\n\nLe parc est souvent photographié pour ses lions et ses hippopotames. Mais ses rives, ses villages et ses saisons rappellent qu'un espace protégé reste lié aux personnes qui vivent tout autour.",
      "Between Lakes Edward and George, Queen Elizabeth National Park brings together savannah, forest, and the Kazinga Channel. Elephants, buffalo, birds, and nearby fishers share a landscape where conservation is never separate from human life.\n\nThe park is often photographed for its lions and hippos. Yet its shores, villages, and seasons remind us that a protected space remains tied to the people living around it."
    ],
    [
      "Le mont Elgon, une montagne qui s'étale",
      "Mount Elgon: A Broad Mountain",
      "Le mont Elgon ne se dresse pas comme une pointe isolée: son ancien volcan s'étale à la frontière du Kenya et de l'Ouganda. Ses pentes cultivées, ses cascades et ses forêts donnent à la montagne une présence quotidienne pour les communautés voisines.\n\nPlus haut, les sentiers atteignent des paysages ouverts et la vaste caldeira. Descendre de ces hauteurs, c'est retrouver les jardins et les maisons: le mont Elgon est à la fois relief, réserve d'eau et voisin familier.",
      "Mount Elgon does not rise like an isolated peak: its ancient volcano spreads across the Kenya–Uganda border. Its cultivated slopes, waterfalls, and forests give the mountain a daily presence for nearby communities.\n\nHigher up, trails reach open landscapes and the vast caldera. Coming down from those heights means finding gardens and homes again: Mount Elgon is at once landform, water reserve, and familiar neighbour."
    ]
  ],
  "gastronomie": [
    [
      "Le luwombo, un plat enveloppé de patience",
      "Luwombo: A Dish Wrapped in Patience",
      "Le luwombo se reconnaît d'abord à ses feuilles de bananier. Viande, poisson ou champignons peuvent y cuire lentement dans une sauce, enveloppés avec soin. Quand on ouvre le paquet, le parfum arrive avant les mots.\n\nParticulièrement associé au Buganda, le plat se prépare pour des repas importants autant que dans des cuisines familiales. Il rappelle qu'en cuisine, la patience peut être un ingrédient.",
      "Luwombo is first recognised by its banana leaves. Meat, fish, or mushrooms may cook slowly in sauce, carefully wrapped. When the parcel is opened, the scent arrives before words.\n\nClosely associated with Buganda, it is made for important meals as well as family kitchens. It reminds us that in cooking, patience can be an ingredient."
    ],
    [
      "Le café, du jardin à la tasse",
      "Coffee: From Garden to Cup",
      "Dans de nombreuses régions, les caféiers poussent près des maisons et des jardins. Les cerises sont cueillies, séchées ou lavées, puis leur parcours se poursuit vers les coopératives, les acheteurs et les torréfacteurs.\n\nLe café ougandais est souvent présenté comme une exportation. Avant cela, c'est le travail précis de familles agricoles, soumis aux saisons et aux prix. Une tasse raconte une longue chaîne de mains.",
      "In many regions, coffee trees grow near homes and gardens. Cherries are picked, dried or washed, then travel on to cooperatives, buyers, and roasters.\n\nUgandan coffee is often presented as an export. Before that, it is the careful work of farming families, subject to seasons and prices. A cup tells a long chain of hands."
    ]
  ]
};
Object.entries(cultureStoriesAlreadyPresent).forEach(([category, stories]) => {
  cultureCategories[category].stories.push(...stories.map(([frTitle, enTitle, fr, en]) => ({ title: { fr: frTitle, en: enTitle }, fr, en })));
});

Object.entries(cultureStoryAdditions).forEach(([category, stories]) => {
  cultureCategories[category].stories.push(...stories.map(([frTitle, enTitle, fr, en]) => ({
    title: { fr: frTitle, en: enTitle }, fr, en
  })));
});

// ============================================
// CULTURE MODAL — category cards open a modal with that
// category's stories and an 8-slide photo carousel.
// ============================================
function buildCarousel(container, catKey, lang = (document.documentElement.getAttribute("data-lang") || "fr")) {
  const startingIndex = Number(container.dataset.carouselIndex || 0);
  container.innerHTML = "";
  const existingCaption = container.nextElementSibling;
  if (existingCaption && existingCaption.classList.contains("carousel-caption")) {
    existingCaption.remove();
  }

  const track = document.createElement("div");
  track.className = "carousel-track";
  for (let i = 1; i <= 8; i++) {
    const slide = document.createElement("div");
    slide.className = "carousel-slide";

    const img = document.createElement("img");
    img.alt = "";
    img.style.width = "100%";
    img.style.height = "100%";
    img.style.objectFit = "cover";
    img.src = "images/" + catKey + "-" + i + ".jpg";
    img.onerror = function () {
      // No photo uploaded yet for this slot — fall back to the existing placeholder.
      slide.innerHTML = "";
      slide.textContent = (lang === "fr" ? "Photo " : "Photo ") + i + " / 8";
    };
    slide.appendChild(img);
    track.appendChild(slide);
  }

  const prevBtn = document.createElement("button");
  prevBtn.className = "carousel-nav carousel-prev";
  prevBtn.setAttribute("aria-label", lang === "fr" ? "Photo précédente" : "Previous photo");
  prevBtn.innerHTML = "‹";
  const nextBtn = document.createElement("button");
  nextBtn.className = "carousel-nav carousel-next";
  nextBtn.setAttribute("aria-label", lang === "fr" ? "Photo suivante" : "Next photo");
  nextBtn.innerHTML = "›";

  const dots = document.createElement("div");
  dots.className = "carousel-dots";
  const dotEls = [];
  for (let i = 0; i < 8; i++) {
    const dot = document.createElement("button");
    dot.className = "carousel-dot" + (i === startingIndex ? " is-active" : "");
    dot.setAttribute("aria-label", (lang === "fr" ? "Aller à la photo " : "Go to photo ") + (i + 1));
    dots.appendChild(dot);
    dotEls.push(dot);
  }

  let index = (startingIndex + 8) % 8;
  function goTo(i) {
    index = (i + 8) % 8;
    container.dataset.carouselIndex = String(index);
    track.style.transform = "translateX(-" + index * 100 + "%)";
    dotEls.forEach((d, di) => d.classList.toggle("is-active", di === index));
  }
  prevBtn.addEventListener("click", () => goTo(index - 1));
  nextBtn.addEventListener("click", () => goTo(index + 1));
  dotEls.forEach((d, di) => d.addEventListener("click", () => goTo(di)));

  container.appendChild(track);
  container.appendChild(prevBtn);
  container.appendChild(nextBtn);
  container.appendChild(dots);
  goTo(index);

  const caption = document.createElement("p");
  caption.className = "carousel-caption";
  caption.textContent = lang === "fr" ? "Ajoutez une légende ici" : "Add a caption here";
  container.insertAdjacentElement("afterend", caption);
}

function initCultureModal() {
  const modal = document.getElementById("cultureModal");
  if (!modal || modal.dataset.cultureModalInitialized === "true") return;
  modal.dataset.cultureModalInitialized = "true";

  const closeBtn = document.getElementById("cultureModalClose");
  const titleEl = document.getElementById("cultureModalTitle");
  const storiesEl = document.getElementById("cultureModalStories");
  const carouselEl = document.getElementById("cultureModalCarousel");
  let activeCategoryKey = null;

  function escapeCultureText(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function stopCultureAudio() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    storiesEl.querySelectorAll(".culture-story-listen").forEach((button) => {
      button.classList.remove("is-playing");
    });
  }

  function renderCultureStories(catKey, preserveOpenTranslations) {
    const cat = cultureCategories[catKey];
    if (!cat) return;

    const lang = document.documentElement.getAttribute("data-lang") === "en" ? "en" : "fr";
    const otherLang = lang === "fr" ? "en" : "fr";
    const openTranslationIndices = preserveOpenTranslations
      ? new Set(Array.from(storiesEl.querySelectorAll("details.translation-reveal[open]"))
          .map((details) => details.getAttribute("data-story-index")))
      : new Set();

    // Avoid a detached speaker button appearing to play after a live language switch.
    stopCultureAudio();
    titleEl.textContent = cat.name[lang] || cat.name.fr;

    const photoFallback = lang === "fr" ? "Ajoutez une photo ici" : "Add a photo here";
    const listenLabel = lang === "fr" ? "Écouter l'histoire en français" : "Listen to the story in French";
    const translationLabel = lang === "fr" ? "Lire en anglais ▼" : "Read in French ▼";

    storiesEl.innerHTML = cat.stories.map((story, storyIndex) => {
      const mainParagraphs = String(story[lang] || story.fr || "").split(/\n\n+/).map((p) => p.trim()).filter(Boolean);
      const otherParagraphs = String(story[otherLang] || story.fr || "").split(/\n\n+/).map((p) => p.trim()).filter(Boolean);
      const title = (story.title && (story.title[lang] || story.title.fr)) || "";
      let bodyHtml = "";

      if (mainParagraphs.length) {
        bodyHtml += "<p>" + escapeCultureText(mainParagraphs[0]) + "</p>";
      }
      if (mainParagraphs.length > 1) {
        const imgSrc = "images/" + catKey + "-story" + (storyIndex + 1) + ".jpg";
        bodyHtml += '<div class="culture-story-photo" data-fallback="' + escapeCultureText(photoFallback) + '"><img src="' + imgSrc + '" alt="" style="width:100%;height:100%;object-fit:cover;object-position:top;" onerror="this.parentElement.textContent=this.parentElement.dataset.fallback;"></div>';
        bodyHtml += mainParagraphs.slice(1).map((p) => "<p>" + escapeCultureText(p) + "</p>").join("");
      }

      const listenButton = ("speechSynthesis" in window && "SpeechSynthesisUtterance" in window)
        ? ' <button type="button" class="listen-btn culture-story-listen" data-story-index="' + storyIndex + '" aria-label="' + escapeCultureText(listenLabel) + '" title="' + escapeCultureText(listenLabel) + '">🔊</button>'
        : "";
      const detailsOpen = openTranslationIndices.has(String(storyIndex)) ? " open" : "";
      const translationHtml = '<details class="story-answers translation-reveal" data-story-index="' + storyIndex + '"' + detailsOpen + '><summary>' + translationLabel + '</summary><div class="translation-text" lang="' + otherLang + '">' +
        otherParagraphs.map((p) => "<p>" + escapeCultureText(p) + "</p>").join("") +
        "</div></details>";

      return '<div class="culture-story" lang="' + lang + '"><h4>' + escapeCultureText(title) + listenButton + '</h4>' + bodyHtml + translationHtml + '</div>';
    }).join("");

    storiesEl.querySelectorAll(".culture-story-listen").forEach((button) => {
      button.addEventListener("click", () => {
        const storyIndex = Number(button.getAttribute("data-story-index"));
        const frenchText = String(cat.stories[storyIndex] && cat.stories[storyIndex].fr || "").replace(/\s+/g, " ").trim();
        if (!frenchText || !("speechSynthesis" in window) || typeof SpeechSynthesisUtterance === "undefined") return;

        stopCultureAudio();
        const utterance = new SpeechSynthesisUtterance(frenchText);
        utterance.lang = "fr-FR";
        utterance.rate = 0.9;
        const frenchVoice = cachedVoices.find((voice) => voice.lang && voice.lang.toLowerCase().startsWith("fr"));
        if (frenchVoice) utterance.voice = frenchVoice;

        button.classList.add("is-playing");
        utterance.onend = () => button.classList.remove("is-playing");
        utterance.onerror = () => button.classList.remove("is-playing");
        window.speechSynthesis.speak(utterance);
      });
    });

    buildCarousel(carouselEl, catKey, lang);
  }

  function openModal(catKey) {
    const cat = cultureCategories[catKey];
    if (!cat) return;
    activeCategoryKey = catKey;
    // Match the original carousel behaviour on a newly opened category;
    // language changes within that open category keep the current slide.
    carouselEl.dataset.carouselIndex = "0";
    renderCultureStories(catKey, false);
    modal.hidden = false;
  }

  function closeModal() {
    stopCultureAudio();
    modal.hidden = true;
    activeCategoryKey = null;
  }

  document.querySelectorAll(".category-card").forEach((card) => {
    card.addEventListener("click", () => openModal(card.getAttribute("data-category")));
  });

  // The global toggle dispatches this event after updating data-lang.
  // Refresh only the open Culture modal, preserving which translations were expanded.
  document.addEventListener("site-language-change", () => {
    if (!modal.hidden && activeCategoryKey) {
      renderCultureStories(activeCategoryKey, true);
    }
  });

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });
}

document.addEventListener("DOMContentLoaded", initCultureModal);


// ============================================
// LE BAGUETTE BULLETIN
// Add future issues to this list only. The section sorts, counts and
// displays them automatically, so no layout changes are needed for No. 11+.
// ============================================
const bulletins = [
  {
    bulletin_number: 1,
    title: "Tu Vs Vous",
    caption: "Be wise. Be polite. Be baguette smart.\n\nFrench 101: Pronouns carry emotional damage, mix them up and voilà, you have started a situation.",
    body: "The choice between using \"tu\" versus \"vous\" doesn't only depend on whether the situation is formal or informal.\n\nIt also depends on relationship, age, context, region, gender and personal habits.\n\nFrench is personal like that. Choose wisely. 😬",
    created_at: "2026-01-07"
  },
  {
    bulletin_number: 2,
    title: "Je dis ça, je dis rien",
    caption: "When you want to gossip, correct someone, or throw a little shade but pretend you didn't? Voilà 😂",
    body: "It's a modern French expression used when you are giving a piece of advice, but want to stress it's just a suggestion.\n\n\"Je n'aime pas beaucoup cette robe sur toi. Enfin, je dis ça, je dis rien !\"\n\n\"I don't love this dress on you. I mean, I'm just saying.\"",
    created_at: "2026-01-14"
  },
  {
    bulletin_number: 3,
    title: "Speak Up, Speak Out Loud",
    caption: "🚨 PSA: Your brain voice doesn't speak French, your mouth does.",
    body: "Confidence starts with volume (and croissants). 😁 Speak up!\n\nWhen you're exercising in French, repeating sentences for example, make sure you speak out-loud and not just in your head.\n\nYou need to get accustomed to your French voice to speak French with confidence in the real world.",
    created_at: "2026-01-21"
  },
  {
    bulletin_number: 4,
    title: "Madame vs Mademoiselle",
    caption: "France loves tradition with a twist. Some things never disappear, they just… rebrand.",
    body: "Since 2012, French official documents dropped \"Mademoiselle\" for \"Madame\" (Mme), no matter the marital status.\n\nBut in daily conversation, \"Mademoiselle\" is still alive and well, just never for a 12-year-old!\n\nTraditionally: married = Madame, unmarried = Mademoiselle",
    created_at: "2026-01-28"
  },
  {
    bulletin_number: 5,
    title: "Kiffer",
    caption: "To kiffer is more than to like, it's that spark, that extra sauce.",
    body: "\"Un kiffe\", \"kiffer\" — this is modern slang which is very popular nowadays.\n\nAs a verb, \"kiffer\" means to enjoy or to like.\n\n\"Je kiffe cette fille\" — I like/love/am attracted to this girl.\n\nAs a noun, \"un kiffe\" means an awesome thing, a big pleasure.\n\n\"Quel kiffe ce bouquin\" — what an awesome book.",
    created_at: "2026-02-04"
  },
  {
    bulletin_number: 6,
    title: "Ça le fait",
    caption: "Ça le fait = answer to almost everything in life. Basically, your chill friend in phrase form. 😌",
    body: "Modern French expression: \"ça le fait\" or \"ça ne le fait pas.\"\n\nIt is used a lot to say: 'it works, it's a good fit, it'll do.'\n\n\"Tu as besoin de plus de citrons ?\" — Do you need any more lemons?\n\n\"Non : deux, ça le fait.\" — No: two will do fine.",
    created_at: "2026-02-11"
  },
  {
    bulletin_number: 7,
    title: "Aujourd'hui, Nous Sommes",
    caption: "Aujourd'hui, nous sommes… because French likes to keep today a team sport.",
    body: "When talking about today, it's common in French to say \"today we are\" instead of \"today is,\" although both are possible.\n\n\"Aujourd'hui, nous sommes le 04 Septembre\"\n\n\"Aujourd'hui, c'est le 04 Septembre\"",
    created_at: "2026-02-18"
  },
  {
    bulletin_number: 8,
    title: "The Imparfait Sound",
    caption: "Imparfait endings all sound the same… kinda like everyone asking \"Je voudrais…\"",
    body: "In the imparfait, the endings \"ais\", \"ais\", \"ait\" and \"aient\" are all pronounced exactly the same way: \"è\". Lots of letters for only one sound!",
    created_at: "2026-02-25"
  },
  {
    bulletin_number: 9,
    title: "Keep It Simple!",
    caption: "Why say \"chirurgie\" when you can say \"opération\"? Say it simple, say it loud, communication wins!",
    body: "When speaking French, your first goal isn't perfection—it's communication.\n\nGet your point across. That's already a win!\n\nFrench hack: Less stress, more success.",
    created_at: "2026-03-04"
  },
  {
    bulletin_number: 10,
    title: "French Listening Hack",
    caption: "They say practice makes perfect… but only with the right French audio.\n\nFrench listening isn't just about hearing sounds, it's about picking the right ones.",
    body: "The key to improving your listening? Listen to spoken French!\n\nBut beware... not every audio helps. The real quest is finding material that matches your level.\n\nRight tool = steady progress. Wrong tool = just noise.",
    created_at: "2026-03-11"
  }
,
  {
    bulletin_number: 11,
    collection: "French Nuggets",
    title: "French words love a plot twist!",
    image: "/images/nugget-11.jpg",
    caption: "You see a familiar-looking French word and think, I've got this. Then French changes the meaning on you.\n\nWelcome to the world of faux amis — false friends. These are words that look or sound familiar in another language but mean something different.",
    body: "A few examples worth remembering:\n\nUne injure = an insult. It is not an injury. An injury is une blessure.\n\nLe théâtre = the theatre or a playhouse. For a cinema, say le cinéma.\n\nL'argent = money in general. La monnaie can mean change or currency.\n\nTry these:\n\nIl m'a fait une injure. — He insulted me.\n\nElle a une blessure au bras. — She has an injury on her arm.\n\nJe vais au cinéma. — I'm going to the cinema.\n\nThe trick? Don't trust a word just because it looks familiar. French has a few identity thieves.\n\nA good vocabulary is useful. A suspicious mind is even better.",
    created_at: "2026-11-11"
  },
  {
    bulletin_number: 12,
    collection: "French Nuggets",
    image: "/images/nugget-12.jpg",
    title: "Chialer: not your ordinary crying!",
    caption: "Not every French word for crying carries the same attitude. You probably know pleurer — to cry. But have you met chialer?",
    body: "Pleurer is the ordinary, neutral verb for crying. Chialer is informal and often expresses annoyance, frustration or contempt. Depending on the context, it can sound dismissive: something like “to whine” or “to bawl”.\n\nLe bébé pleure. — The baby is crying.\n\nArrête de chialer ! — Stop whining!\n\nYou will hear chialer in informal conversations, films and everyday speech. But be careful: it is not the word to use in every situation. If someone is genuinely upset, pleurer is usually the safer choice.\n\nFrench has different ways of crying. Choose your vocabulary before you choose your drama.",
    created_at: "2026-11-18"
  },
  {
    bulletin_number: 13,
    collection: "French Nuggets",
    image: "/images/nugget-13.jpg",
    title: "Your French doesn't sound like it's written!",
    caption: "Here's a little secret: the French you read in a textbook and the French you hear in a café are not always identical.",
    body: "In everyday spoken French, people often drop ne from negative sentences.\n\nWritten or careful French: Je ne me coiffe pas.\n\nEveryday spoken French: Je me coiffe pas.\n\nAnother example: Je ne sais pas. Often heard as: Je sais pas.\n\nIn very informal speech, you may hear reductions such as Je suis → J'suis or Chuis.\n\nThese forms are common in casual conversation, but they are not all appropriate in formal writing or every situation. Learn the complete form first, then learn to recognise how people actually speak.\n\nBecause understanding French is not just about reading the sentence. It's about recognising it when someone says it at full speed.",
    created_at: "2026-11-25"
  },
  {
    bulletin_number: 14,
    collection: "French Nuggets",
    image: "/images/nugget-14.jpg",
    title: "Je gère. I've got this!",
    caption: "Someone asks if you can handle a task. You want to say, “Don't worry, I've got it.” In everyday French, try: Je gère.",
    body: "Gérer means to manage or handle something. In informal conversation, Je gère can mean I've got this, I'll handle it, or I'm managing.\n\nNe t'inquiète pas, je gère. — Don't worry, I've got this.\n\nTu peux t'occuper du projet ? — Can you take care of the project?\n\nOui, je gère. — Yes, I'll handle it.\n\nYou can also say Je m'en occupe. — I'll take care of it. Je gère has a confident, casual feel. Je m'en occupe is a little more direct about taking responsibility for the task.\n\nNext time someone gives you a problem, you don't need a speech. Just say: Je gère. Then, of course, make sure you actually do.",
    created_at: "2026-12-02"
  },
  {
    bulletin_number: 15,
    collection: "French Nuggets",
    image: "/images/nugget-15.jpg",
    title: "We're not here to play marbles!",
    caption: "On n'est pas là pour jouer aux billes. Literally: “We're not here to play marbles.”",
    body: "The expression is not really about marbles. It is used to remind people that something is serious and that they are expected to focus or get things done.\n\nImagine a team meeting where everyone is joking around while a deadline approaches. Someone might say: Bon, on se concentre. On n'est pas là pour jouer aux billes. — Right, let's focus. We're not here to mess around.\n\nThe expression can sound firm, playful or slightly impatient depending on the tone and situation. It is a colourful way of saying that the task at hand matters.\n\nThe marbles can wait. The deadline cannot.",
    created_at: "2026-12-09"
  },
  {
    bulletin_number: 16,
    collection: "French Nuggets",
    image: "/images/nugget-16.jpg",
    title: "Chercher doesn't need a plus-one!",
    caption: "One small French mistake that keeps appearing: adding pour after chercher. In English, we say “look for”. So it feels natural to translate that directly.",
    body: "In French, chercher takes a direct object when it means “to look for”. You do not need pour.\n\nJe cherche mes clés. — I'm looking for my keys.\n\nElle cherche un emploi. — She's looking for a job.\n\nNous cherchons un restaurant. — We're looking for a restaurant.\n\nNot: Je cherche pour mes clés.\n\nDo not confuse chercher with chercher à, which has a different construction: Il cherche à comprendre. — He's trying to understand.\n\nWhen you mean “look for something”, go straight to the object. Chercher can manage without pour. It doesn't need a plus-one.",
    created_at: "2026-12-16"
  },
  {
    bulletin_number: 17,
    collection: "French Nuggets",
    image: "/images/nugget-17.jpg",
    title: "I'm hot or I have hot?",
    caption: "English says “I'm hot.” French takes another route. For temperature, French uses avoir — to have.",
    body: "J'ai chaud. — I'm hot.\n\nJ'ai froid. — I'm cold.\n\nJ'ai faim. — I'm hungry.\n\nJ'ai soif. — I'm thirsty.\n\nJ'ai chaud, ouvre la fenêtre ! — I'm hot, open the window!\n\nTu as froid ? — Are you cold?\n\nNous avons faim. — We're hungry.\n\nIls ont soif. — They're thirsty.\n\nJe suis chaud does exist, but it can mean that you're enthusiastic or ready for something. Depending on the context, it can also have a suggestive meaning. If you're simply feeling the heat, say J'ai chaud.",
    created_at: "2026-12-23"
  },
  {
    bulletin_number: 18,
    collection: "French Nuggets",
    image: "/images/nugget-18.jpg",
    title: "Si, not oui! The French disagreement trap.",
    caption: "Tu n'aimes pas le café ? You do like coffee. How do you answer? In French, this is where si comes in.",
    body: "When someone makes a negative statement or asks a negative question, si can be used to contradict it.\n\nTu ne parles pas français ? — You don't speak French?\n\nSi, je parle français ! — Yes, I do speak French!\n\nTu n'as pas faim ? — Aren't you hungry?\n\nSi, j'ai faim. — Yes, I am hungry.\n\nOui generally confirms an affirmative statement or answers an ordinary affirmative question. Si contradicts a negative statement or question. It is a small word, but it can save you from giving the wrong impression.",
    created_at: "2026-12-30"
  },
  {
    bulletin_number: 19,
    collection: "French Nuggets",
    image: "/images/nugget-19.jpg",
    title: "Where did that extra T come from?",
    caption: "You are reading a French question and suddenly there is a letter t between the verb and the pronoun. Où va-t-il ? Who invited that T?",
    body: "It is called the t euphonique. It is added in certain inversion questions when the verb ends in a vowel sound and the pronoun il, elle or on follows. It makes the sentence easier to pronounce.\n\nOù va-t-il ? — Where is he going?\n\nComment parle-t-elle ? — How does she speak?\n\nQuand arrive-t-on ? — When are we arriving?\n\nNotice the hyphens. They are part of the written construction. The extra T is not a new verb ending. It is there to help the sounds flow.",
    created_at: "2027-01-06"
  },
  {
    bulletin_number: 20,
    collection: "French Nuggets",
    image: "/images/nugget-20.jpg",
    title: "April fools? Non. April clothing advice!",
    caption: "En avril, ne te découvre pas d'un fil. En mai, fais ce qu'il te plaît. A classic French saying about the unpredictable spring weather.",
    body: "The first part advises you not to dress too lightly in April, even if the weather starts feeling warm. The second part says that by May, you can dress more freely and do as you please.\n\n“In April, don't shed even a thread. In May, do as you please.”\n\nIt is traditional advice, not a scientific weather forecast.\n\nSe découvrir — to uncover oneself or remove a layer of clothing.\n\nUn fil — a thread.\n\nCe qu'il te plaît — what you please / what you like.\n\nApril sunshine is not a contract. Keep your jacket nearby.",
    created_at: "2027-01-13"
  }
];

window.BULLETINS = bulletins;

function makeBulletinParagraphs(text, className) {
  const fragment = document.createDocumentFragment();
  text.split(/\n\n+/).forEach((paragraph) => {
    const element = document.createElement("p");
    element.className = className;
    element.textContent = paragraph;
    fragment.appendChild(element);
  });
  return fragment;
}

function initBulletins() {
  const featured = document.getElementById("featuredBulletin");
  const status = document.getElementById("bulletinStatus");
  const archive = document.getElementById("bulletinArchive");
  const archiveToggle = document.getElementById("bulletinArchiveToggle");
  const archiveGrid = document.getElementById("bulletinGrid");
  if (!featured || !status || !archive || !archiveToggle || !archiveGrid || !bulletins.length) return;

  const issues = [...bulletins].filter((issue) => issue.collection !== "French Nuggets").sort((a, b) => b.bulletin_number - a.bulletin_number);
  const latest = issues[0];
  status.textContent = `Latest issue · No. ${latest.bulletin_number} · ${issues.length} issues published`;

  const dateFormat = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" });
  function createBulletinCard(issue, isFeatured = false) {
    const card = document.createElement("article");
    card.className = isFeatured ? "featured-bulletin-card" : "bulletin-card";

    const meta = document.createElement("div");
    meta.className = "bulletin-meta";
    const number = document.createElement("span");
    number.textContent = `No. ${issue.bulletin_number}`;
    const date = document.createElement("time");
    date.dateTime = issue.created_at;
    date.textContent = dateFormat.format(new Date(`${issue.created_at}T12:00:00`));
    meta.append(number, date);

    const title = document.createElement("h3");
    title.textContent = issue.title;
    const caption = document.createElement("div");
    caption.className = "bulletin-caption";
    caption.appendChild(makeBulletinParagraphs(issue.caption, "bulletin-caption-text"));

    const details = document.createElement("details");
    details.className = "bulletin-details";
    const summary = document.createElement("summary");
    summary.textContent = isFeatured ? "Read the latest →" : "Read more →";
    const body = document.createElement("div");
    body.className = "bulletin-body";
    body.appendChild(makeBulletinParagraphs(issue.body, "bulletin-body-text"));
    details.append(summary, body);
    card.append(meta, title, caption, details);
    return card;
  }

  featured.appendChild(createBulletinCard(latest, true));
  issues.filter((issue) => issue.bulletin_number !== latest.bulletin_number).forEach((issue) => archiveGrid.appendChild(createBulletinCard(issue)));

  const revealCards = (grid) => {
    const cards = grid.querySelectorAll(".bulletin-card");
    if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12 });
      cards.forEach((card) => observer.observe(card));
    } else {
      cards.forEach((card) => card.classList.add("is-visible"));
    }
  };

  archiveToggle.addEventListener("click", () => {
    const willOpen = archive.hidden;
    archive.hidden = !willOpen;
    archiveToggle.setAttribute("aria-expanded", String(willOpen));
    archiveToggle.textContent = willOpen ? "Hide bulletin archive ↑" : "Browse all bulletins →";
    if (willOpen) revealCards(archiveGrid);
  });

}
document.addEventListener("DOMContentLoaded", initBulletins);


// ============================================
// SITE LOCK CHECK
// Reads SITE_LOCKED from lock.js. If true, covers the page with a
// friendly "closed" message instead of the real content.
// ============================================
function initSiteLock() {
  const locked = typeof SITE_LOCKED !== "undefined" && SITE_LOCKED === true;
  if (!locked) return;

  document.body.style.overflow = "hidden";

  const title = translations.lock_title.fr;
  const text = translations.lock_text.fr;
  const sign = translations.lock_sign.fr;

  const overlay = document.createElement("div");
  overlay.className = "site-lock-overlay";
  overlay.innerHTML = `
    <div class="site-lock-card">
      <div class="site-lock-icon">📚</div>
      <h2 class="site-lock-title">${title}</h2>
      <p class="site-lock-text">${text}</p>
      <p class="site-lock-sub">${sign}</p>
    </div>
  `;
  document.body.appendChild(overlay);
}

document.addEventListener("DOMContentLoaded", initSiteLock);

// Story audio uses the French story text only. Translation panels are never included.
function initStoryListenButtons() {
  if (!("speechSynthesis" in window)) return;
  document.querySelectorAll(".story-block, .dialogue-text").forEach((block) => {
    if (block.querySelector(":scope > .story-listen-btn")) return;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "listen-btn story-listen-btn";
    button.textContent = "🔊 Écouter l’histoire";
    button.addEventListener("click", () => {
      window.speechSynthesis.cancel();
      const key = block.getAttribute("data-i18n");
      const frenchText = block.dataset.audioFr || (key && translations[key]?.fr) || block.textContent.trim();
      block.dataset.audioFr = frenchText;
      const utterance = new SpeechSynthesisUtterance(frenchText);
      utterance.lang = "fr-FR";
      utterance.rate = 0.9;
      const voice = cachedVoices.find((item) => item.lang?.toLowerCase().startsWith("fr"));
      if (voice) utterance.voice = voice;
      window.speechSynthesis.speak(utterance);
    });
    block.prepend(button);
  });
}
document.addEventListener("DOMContentLoaded", initStoryListenButtons);
