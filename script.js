const restaurants = [
    {
        name: "Le Jules Verne",
        cuisine: "Gourmet",
        country: "França",
        rating: 4.9,
        image: "https://www.obonparis.com/uploads/Madame%20Brasserie/DSC02306-Enhanced-NR.jpg",
        feedback: "Uma experiência gastronômica inesquecível na Torre Eiffel com vista para Paris.",
        address: "Avenue Gustave Eiffel, 75007 Paris, França",
        hours: "12:00 - 13:30, 19:00 - 21:00",
        dishImages: [
            "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=400",
            "https://images.unsplash.com/photo-1576402187878-974f67f9aaed?q=80&w=400"
        ],
        reviews: [
            { user: "Jean L.", text: "A vista é tão espetacular quanto a comida.", stars: 5 },
            { user: "Marta F.", text: "Alta gastronomia francesa impecável.", stars: 5 }
        ],
        priceLevel: "$$$$",
        instagram: "@lejulesverneparis",
        whatsapp: "+33145556144"
    },
    {
        name: "Franklin Barbecue",
        cuisine: "Gourmet",
        country: "EUA",
        rating: 4.8,
        image: "https://images.squarespace-cdn.com/content/v1/68e8046383dcbe440e273429/c777f434-5ee2-4237-b0f7-2032496d0796/Franklin+BBQ_Building+Dusk.jpg",
        feedback: "O melhor churrasco texano. O brisket derrete na boca e vale a fila.",
        address: "900 E 11th St, Austin, TX 78702, EUA",
        hours: "11:00 - 15:00",
        dishImages: [
            "https://images.unsplash.com/photo-1432139509613-5c4255a78e03?q=80&w=400",
            "https://images.unsplash.com/photo-1563245332-69217277d704?q=80&w=400"
        ],
        reviews: [
            { user: "Ricardo O.", text: "A carne é de outro mundo, muito macia e saborosa.", stars: 5 },
            { user: "Felipe S.", text: "A espera na fila faz parte da experiência.", stars: 5 }
        ],
        priceLevel: "$$",
        instagram: "@franklinbbq",
        whatsapp: "+15124446300"
    },
    {
        name: "Pujol",
        cuisine: "Gourmet",
        country: "México",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1615870216519-2f9fa575fa5c?q=80&w=1000",
        feedback: "Culinária mexicana reinventada. O Mole Madre é uma obra de arte.",
        address: "Tennyson 133, Polanco, Cidade do México, México",
        hours: "13:30 - 22:45",
        dishImages: [
            "https://images.unsplash.com/photo-1625398407796-82650a8c135f?q=80&w=400",
            "https://images.unsplash.com/photo-1613514785940-daed07799d9b?q=80&w=400"
        ],
        reviews: [
            { user: "Carlos S.", text: "Sabores complexos e autênticos do México.", stars: 5 },
            { user: "Clara M.", text: "Serviço atencioso e pratos surpreendentes.", stars: 5 }
        ],
        priceLevel: "$$$",
        instagram: "@pujolrestaurant",
        whatsapp: "+525555454111"
    },
    {
        name: "Gaggan Anand",
        cuisine: "Gourmet",
        country: "Tailândia",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=1000",
        feedback: "Culinária indiana progressiva em Bangkok. Uma jornada sensorial única.",
        address: "68/1 Soi Langsuan, Ploenchit Road, Bangkok, Tailândia",
        hours: "17:30 - 23:00",
        dishImages: [
            "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=400",
            "https://images.unsplash.com/photo-1496116218417-1a781b1c416c?q=80&w=400"
        ],
        reviews: [
            { user: "Sofia A.", text: "Uma experiência teatral e deliciosa.", stars: 5 },
            { user: "Gustavo H.", text: "Sabores inovadores que quebram todas as regras.", stars: 5 }
        ],
        priceLevel: "$$$$",
        instagram: "@gaggan_anand",
        whatsapp: "+6620677050"
    },
    {
        name: "Osteria Francescana",
        cuisine: "Italiana",
        country: "Itália",
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1546549032-9571cd6b27df?q=80&w=1000",
        feedback: "A perfeição da culinária italiana moderna por Massimo Bottura.",
        address: "Via Stella, 22, 41121 Modena, Itália",
        hours: "12:30 - 13:30, 20:00 - 21:00",
        dishImages: [
            "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?q=80&w=400",
            "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?q=80&w=400"
        ],
        reviews: [
            { user: "Lorenzo M.", text: "Uma verdadeira obra-prima gastronômica.", stars: 5 },
            { user: "Ana Paula", text: "Cinco texturas de Parmigiano Reggiano é inesquecível.", stars: 5 }
        ],
        priceLevel: "$$$$",
        instagram: "@osteriafrancescana",
        whatsapp: "+39059223912"
    },
    {
        name: "Sukiyabashi Jiro",
        cuisine: "Japonesa",
        country: "Japão",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=1000",
        feedback: "O mais famoso sushi do mundo. Ingredientes na sua forma mais pura.",
        address: "4-2-15 Ginza, Chuo City, Tokyo 104-0061, Japão",
        hours: "11:30 - 14:00, 17:30 - 20:30",
        dishImages: [
            "https://images.unsplash.com/photo-1579027989536-b7b1f875659b?q=80&w=400",
            "https://images.unsplash.com/photo-1611143669185-af224c5e3252?q=80&w=400"
        ],
        reviews: [
            { user: "Kenji T.", text: "A precisão e dedicação ao ofício são palpáveis.", stars: 5 },
            { user: "Julia L.", text: "O melhor sushi da minha vida.", stars: 5 }
        ],
        priceLevel: "$$$$",
        instagram: "@jirosushi_official",
        whatsapp: "+81335353600"
    },
    {
        name: "D.O.M.",
        cuisine: "Brasileira",
        country: "Brasil",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1000",
        feedback: "Ingredientes amazônicos elevados à alta gastronomia internacional.",
        address: "Rua Barão de Capanema, 549 - Jardins, São Paulo, Brasil",
        hours: "12:00 - 15:00, 19:00 - 23:00",
        dishImages: [
            "https://images.unsplash.com/photo-1580476262798-bddd9f4b7369?q=80&w=400",
            "https://images.unsplash.com/photo-1572441713132-c542fc4fe282?q=80&w=400"
        ],
        reviews: [
            { user: "Marcos V.", text: "Alex Atala mostra o verdadeiro potencial dos ingredientes do Brasil.", stars: 5 },
            { user: "Bia R.", text: "A formiga amazônica é surpreendente e deliciosa.", stars: 4 }
        ],
        priceLevel: "$$$$",
        instagram: "@domrestaurante",
        whatsapp: "+551130880761"
    },
    {
        name: "The Fat Duck",
        cuisine: "Gourmet",
        country: "Reino Unido",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=1000",
        feedback: "Gastronomia molecular e experiências multissensoriais no interior da Inglaterra.",
        address: "High St, Bray SL6 2AQ, Reino Unido",
        hours: "12:00 - 13:15, 19:00 - 20:15",
        dishImages: [
            "https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?q=80&w=400",
            "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=400"
        ],
        reviews: [
            { user: "Heloisa C.", text: "O Som do Mar é um prato que você ouve e degusta.", stars: 5 },
            { user: "Fernando P.", text: "Magia pura em cada prato servido.", stars: 5 }
        ],
        priceLevel: "$$$$",
        instagram: "@thefatduck",
        whatsapp: "+441628580333"
    },
    {
        name: "Belcanto",
        cuisine: "Portuguesa",
        country: "Portugal",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=1000",
        feedback: "O melhor da cozinha portuguesa contemporânea por José Avillez.",
        address: "Rua Serpa Pinto, 10A, 1200-026 Lisboa, Portugal",
        hours: "12:30 - 15:00, 19:00 - 23:00",
        dishImages: [
            "https://images.unsplash.com/photo-1562601579-599dec554e85?q=80&w=400",
            "https://images.unsplash.com/photo-1515443961218-a51367888e4b?q=80&w=400"
        ],
        reviews: [
            { user: "Miguel R.", text: "Simplesmente divino, o melhor de Lisboa.", stars: 5 },
            { user: "Sofia P.", text: "Uma explosão de sabores portugueses.", stars: 5 }
        ],
        priceLevel: "$$$$",
        instagram: "@belcanto_joseavillez",
        whatsapp: "+351213420407"
    },
    {
        name: "Asador Etxebarri",
        cuisine: "Gourmet",
        country: "Espanha",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1000",
        feedback: "O domínio absoluto do fogo e da brasa no País Basco.",
        address: "San Juan Plaza, 1, 48291 Atxondo, Bizkaia, Espanha",
        hours: "13:00 - 15:30",
        dishImages: [
            "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=400",
            "https://images.unsplash.com/photo-1470337458703-46ad1756a187?q=80&w=400"
        ],
        reviews: [
            { user: "Iñaki L.", text: "A melhor carne grelhada que já comi.", stars: 5 },
            { user: "Elena M.", text: "A simplicidade elevada à perfeição.", stars: 5 }
        ],
        priceLevel: "$$$",
        instagram: "@asadoretxebarri_oficial",
        whatsapp: "+34946583042"
    },
    {
        name: "Don Julio",
        cuisine: "Argentina",
        country: "Argentina",
        rating: 4.9,
        image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/24/1d/97/e7/don-julio.jpg?w=900&h=500&s=1",
        feedback: "A autêntica parrillada argentina. Carnes de qualidade excepcional.",
        address: "Guatemala 4699, C1425 Cdad. Autónoma de Buenos Aires, Argentina",
        hours: "12:00 - 16:00, 19:00 - 00:00",
        dishImages: [
            "https://images.unsplash.com/photo-1529694157872-d2a247fc9be5?q=80&w=400",
            "https://images.unsplash.com/photo-1543353071-10c8ba85a904?q=80&w=400"
        ],
        reviews: [
            { user: "Juan P.", text: "Ojo de bife inigualável.", stars: 5 },
            { user: "Maria G.", text: "Melhor experiência de churrasco em Buenos Aires.", stars: 5 }
        ],
        priceLevel: "$$$",
        instagram: "@donjuliobsas",
        whatsapp: "+541148323654"
    },
    {
        name: "Disfrutar",
        cuisine: "Gourmet",
        country: "Espanha",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?q=80&w=1000",
        feedback: "Inovação e surpresa constante no coração de Barcelona.",
        address: "C. de Villarroel, 163, 08036 Barcelona, Espanha",
        hours: "13:00 - 15:00, 20:00 - 22:00",
        dishImages: [
            "https://images.unsplash.com/photo-1478145046317-39f10e56b5e9?q=80&w=400",
            "https://images.unsplash.com/photo-1506354666786-959d6d497f1a?q=80&w=400"
        ],
        reviews: [
            { user: "Xavi R.", text: "Uma jornada criativa sem igual.", stars: 5 },
            { user: "Ana B.", text: "O menu degustação é uma obra-prima.", stars: 5 }
        ],
        priceLevel: "$$$$",
        instagram: "@disfrutarbarcelona",
        whatsapp: "+34933486896"
    },
    {
        name: "Fogón Asado",
        cuisine: "Argentina",
        country: "Argentina",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1603360946369-dc9bb6258143?q=80&w=1000",
        feedback: "Uma experiência íntima de asado com os melhores cortes da Argentina.",
        address: "Uriarte 1423, C1414 Cdad. Autónoma de Buenos Aires, Argentina",
        hours: "19:00 - 23:00",
        dishImages: [
            "https://images.unsplash.com/photo-1560053608-13721e0d69e8?q=80&w=400",
            "https://images.unsplash.com/photo-1574484284002-952d92456975?q=80&w=400"
        ],
        reviews: [
            { user: "Lucas M.", text: "Atendimento impecável e carne perfeita.", stars: 5 },
            { user: "Elena F.", text: "O melhor asado que já experimentei.", stars: 5 }
        ],
        priceLevel: "$$$",
        instagram: "@fogon_asado",
        whatsapp: "+541130541423"
    },
    {
        name: "Mirazur",
        cuisine: "Gourmet",
        country: "França",
        rating: 4.9,
        image: "https://gowhere.com.br/wp-content/uploads/2019/09/mirazur-gowheregastro2.png",
        feedback: "Cozinha inspirada no mar, nas montanhas e nos jardins da Riviera Francesa.",
        address: "30 Av. Aristide Briand, 06500 Menton, França",
        hours: "12:15 - 14:00, 19:15 - 21:30",
        dishImages: [
            "https://images.unsplash.com/photo-1550507992-eb63ffee0847?q=80&w=400",
            "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=400"
        ],
        reviews: [
            { user: "Marie L.", text: "A horta própria faz toda a diferença nos sabores.", stars: 5 },
            { user: "Pierre D.", text: "Uma vista de tirar o fôlego e pratos divinos.", stars: 5 }
        ],
        priceLevel: "$$$$",
        instagram: "@restaurantmirazur",
        whatsapp: "+33492418686"
    },
    {
        name: "Eleven Madison Park",
        cuisine: "Gourmet",
        country: "EUA",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=1000",
        feedback: "Alta gastronomia baseada em plantas com foco na sustentabilidade e elegância de NY.",
        address: "11 Madison Ave, New York, NY 10010, EUA",
        hours: "17:30 - 22:00",
        dishImages: [
            "https://images.unsplash.com/photo-1493770348161-369560ae357d?q=80&w=400",
            "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?q=80&w=400"
        ],
        reviews: [
            { user: "John K.", text: "Surpreendente o que eles fazem apenas com vegetais.", stars: 5 },
            { user: "Emily R.", text: "A experiência gastronômica mais refinada de Nova York.", stars: 5 }
        ],
        priceLevel: "$$$$",
        instagram: "@elevenmadisonpark",
        whatsapp: "+12128890905"
    },
    {
        name: "Quintonil",
        cuisine: "Gourmet",
        country: "México",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1625398407796-82650a8c135f?q=80&w=1000",
        feedback: "Uma visão moderna da cozinha mexicana com foco em ingredientes locais e frescos.",
        address: "Newton 55, Polanco, Cidade do México, México",
        hours: "13:00 - 22:00",
        dishImages: [
            "https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?q=80&w=400",
            "https://images.unsplash.com/photo-1586511925558-a4c6376fe65f?q=80&w=400"
        ],
        reviews: [
            { user: "Andrés G.", text: "Sabores autênticos com um toque contemporâneo fantástico.", stars: 5 },
            { user: "Lucia M.", text: "O melhor da Cidade do México, sem dúvidas.", stars: 5 }
        ],
        priceLevel: "$$$",
        instagram: "@rest_quintonil",
        whatsapp: "+525552801660"
    },
    {
        name: "Mani",
        cuisine: "Brasileira",
        country: "Brasil",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1000",
        feedback: "Cozinha autoral brasileira que mistura tradição com vanguarda em São Paulo.",
        address: "Rua Joaquim Antunes, 210 - Jardim Paulistano, São Paulo, Brasil",
        hours: "12:00 - 15:00, 19:30 - 23:00",
        dishImages: [
            "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=400",
            "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?q=80&w=400"
        ],
        reviews: [
            { user: "Fernanda L.", text: "Helena Rizzo é uma artista. O ovo perfeito é de outro mundo.", stars: 5 },
            { user: "Ricardo P.", text: "Ambiente acolhedor e comida excepcional.", stars: 5 }
        ],
        priceLevel: "$$$",
        instagram: "@manimanimani",
        whatsapp: "+551130854148"
    },
    {
        name: "Narisawa",
        cuisine: "Japonesa",
        country: "Japão",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1580822184713-fc5400e7fe10?q=80&w=1000",
        feedback: "Cozinha satoyama que conecta o homem e a natureza através dos sentidos.",
        address: "2-6-15 Minami Aoyama, Minato-ku, Tokyo, Japão",
        hours: "12:00 - 13:00, 18:00 - 20:00",
        dishImages: [
            "https://images.unsplash.com/photo-1534256958597-7fe685cbd745?q=80&w=400",
            "https://images.unsplash.com/photo-1607301406259-dfb186e15de8?q=80&w=400"
        ],
        reviews: [
            { user: "Yuki S.", text: "Uma experiência poética e deliciosa.", stars: 5 },
            { user: "James W.", text: "O respect pelos ingredientes é inspirador.", stars: 5 }
        ],
        priceLevel: "$$$$",
        instagram: "@restaurantnarisawa",
        whatsapp: "+81357850077"
    },
    {
        name: "L'Enclume",
        cuisine: "Gourmet",
        country: "Reino Unido",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=1000",
        feedback: "Gastronomia sustentável e ingredientes colhidos diretamente da fazenda em Cumbria.",
        address: "Cavendish St, Cartmel, Grange-over-Sands LA11 6PZ, Reino Unido",
        hours: "12:00 - 13:30, 18:30 - 20:00",
        dishImages: [
            "https://images.unsplash.com/photo-1606787366850-de6330128bfc?q=80&w=400",
            "https://images.unsplash.com/photo-1432139555190-58524dae6a55?q=80&w=400"
        ],
        reviews: [
            { user: "Sarah J.", text: "O frescor dos vegetais é algo nunca visto antes.", stars: 5 },
            { user: "David T.", text: "Simon Rogan elevou a cozinha britânica a um novo patamar.", stars: 5 }
        ],
        priceLevel: "$$$$",
        instagram: "@lenclume",
        whatsapp: "+441539536362"
    },
    {
        name: "Da Vittorio",
        cuisine: "Italiana",
        country: "Itália",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1498579150354-977475b7ea0b?q=80&w=1000",
        feedback: "A tradição e elegância da cozinha italiana em um ambiente familiar luxuoso.",
        address: "Via Cantalupa, 17, 24060 Brusaporto BG, Itália",
        hours: "12:30 - 14:30, 19:30 - 22:00",
        dishImages: [
            "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=400",
            "https://images.unsplash.com/photo-1481931098730-318b6f776db0?q=80&w=400"
        ],
        reviews: [
            { user: "Giulia B.", text: "Os Paccheri alla Vittorio são lendários por um motivo.", stars: 5 },
            { user: "Marco R.", text: "Serviço de classe mundial e sabores autênticos.", stars: 5 }
        ],
        priceLevel: "$$$$",
        instagram: "@davittoriorestaurant",
        whatsapp: "+39035681024"
    },
    {
        name: "Nahm Bangkok",
        cuisine: "Tailandesa",
        country: "Tailândia",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?q=80&w=1000",
        feedback: "Culinária tailandesa autêntica elevada ao nível de estrela Michelin.",
        address: "27 S Sathorn Rd, Khwaeng Thung Maha Mek, Bangkok, Tailândia",
        hours: "12:00 - 14:00, 18:30 - 22:00",
        dishImages: [
            "https://images.unsplash.com/photo-1559314809-0d155014e29e?q=80&w=400",
            "https://images.unsplash.com/photo-1569562211093-4ed0d0758f12?q=80&w=400"
        ],
        reviews: [
            { user: "Somchai P.", text: "Os sabores são incrivelmente autênticos e complexos.", stars: 5 },
            { user: "Laura B.", text: "Melhor curry verde que já provei na vida.", stars: 5 }
        ],
        priceLevel: "$$$",
        instagram: "@nahmbangkok",
        whatsapp: "+6622258889"
    },
    {
        name: "Central Restaurante",
        cuisine: "Peruana",
        country: "Peru",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?q=80&w=1000",
        feedback: "Uma viagem gastronômica pelos ecossistemas do Peru, do mar aos Andes.",
        address: "Av. Pedro de Osma 301, Barranco, Lima, Peru",
        hours: "12:45 - 13:30, 19:45 - 20:30",
        dishImages: [
            "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?q=80&w=400",
            "https://images.unsplash.com/photo-1600803907087-f56d462fd26b?q=80&w=400"
        ],
        reviews: [
            { user: "Valentina R.", text: "Virgilio Martínez é um gênio. Cada altitude é uma surpresa.", stars: 5 },
            { user: "Diego L.", text: "A experiência mais inovadora que já vivi em um restaurante.", stars: 5 }
        ],
        priceLevel: "$$$$",
        instagram: "@centralrest",
        whatsapp: "+5112428515"
    },
    {
        name: "Maido",
        cuisine: "Peruana",
        country: "Peru",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=1000",
        feedback: "A fusão perfeita entre a culinária peruana e japonesa — Nikkei em sua melhor forma.",
        address: "Calle San Martin 399, Miraflores, Lima, Peru",
        hours: "12:30 - 15:30, 19:00 - 23:00",
        dishImages: [
            "https://images.unsplash.com/photo-1559847844-5315695dadae?q=80&w=400",
            "https://images.unsplash.com/photo-1583623025817-d180a2221d0a?q=80&w=400"
        ],
        reviews: [
            { user: "Camila A.", text: "O tiradito de salmão é poesia no prato.", stars: 5 },
            { user: "Roberto H.", text: "Mitsuharu leva a fusão Nikkei a outro nível.", stars: 5 }
        ],
        priceLevel: "$$$",
        instagram: "@maboroshi_maido",
        whatsapp: "+5114222568"
    },
    {
        name: "Mingles",
        cuisine: "Coreana",
        country: "Coreia do Sul",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=80&w=1000",
        feedback: "Cozinha coreana moderna com técnicas europeias. Uma harmonia perfeita de sabores.",
        address: "757 Hannam-daero, Yongsan-gu, Seoul, Coreia do Sul",
        hours: "12:00 - 14:30, 18:00 - 21:30",
        dishImages: [
            "https://images.unsplash.com/photo-1498654896293-37aacf113fd9?q=80&w=400",
            "https://images.unsplash.com/photo-1583032015879-e5022cb87c3b?q=80&w=400"
        ],
        reviews: [
            { user: "Jihye K.", text: "O chef Mingoo consegue unir tradição e vanguarda com maestria.", stars: 5 },
            { user: "Alex W.", text: "Cada prato conta uma história sobre a Coreia.", stars: 5 }
        ],
        priceLevel: "$$$",
        instagram: "@restaurant_mingles",
        whatsapp: "+82277917047"
    },
    {
        name: "Jungsik",
        cuisine: "Coreana",
        country: "Coreia do Sul",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1583032015879-e5022cb87c3b?q=80&w=1000",
        feedback: "Alta gastronomia coreana reinventada com elegância e sofisticação em Nova York.",
        address: "2 Harrison St, New York, NY 10013, EUA",
        hours: "17:00 - 22:00",
        dishImages: [
            "https://images.unsplash.com/photo-1567533708067-5b72756a927a?q=80&w=400",
            "https://images.unsplash.com/photo-1548940740-204726a19be3?q=80&w=400"
        ],
        reviews: [
            { user: "Michael P.", text: "O bibimbap desconstruído é surpreendente.", stars: 5 },
            { user: "Soyeon L.", text: "Jungsik Yim redefiniu a cozinha coreana no cenário mundial.", stars: 5 }
        ],
        priceLevel: "$$$$",
        instagram: "@jaboritory",
        whatsapp: "+12122192900"
    },
    {
        name: "Arpège",
        cuisine: "Gourmet",
        country: "França",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=1000",
        feedback: "Vegetais elevados à arte pela lenda Alain Passard. Três estrelas Michelin merecidíssimas.",
        address: "84 Rue de Varenne, 75007 Paris, França",
        hours: "12:00 - 14:30, 19:30 - 22:00",
        dishImages: [
            "https://images.unsplash.com/photo-1543339308-43e59d6b73a6?q=80&w=400",
            "https://images.unsplash.com/photo-1457296898342-cdd24585d095?q=80&w=400"
        ],
        reviews: [
            { user: "Sophie D.", text: "Passard faz vegetais cantarem em cada prato.", stars: 5 },
            { user: "Henri M.", text: "A simplicidade que esconde uma complexidade imensa.", stars: 5 }
        ],
        priceLevel: "$$$$",
        instagram: "@alaboratoire_arpege",
        whatsapp: "+33147051009"
    },
    {
        name: "A Casa do Porco",
        cuisine: "Brasileira",
        country: "Brasil",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?q=80&w=1000",
        feedback: "A celebração do porco em São Paulo. Ambiente descontraído com sabores extraordinários.",
        address: "Rua Araújo, 124 - República, São Paulo, Brasil",
        hours: "12:00 - 15:00, 19:00 - 23:30",
        dishImages: [
            "https://images.unsplash.com/photo-1610057099431-d73a1c9d2f2f?q=80&w=400",
            "https://images.unsplash.com/photo-1504544750208-dc0358e63f7f?q=80&w=400"
        ],
        reviews: [
            { user: "Thiago S.", text: "O porchetta é divina. Melhor carne suína do Brasil.", stars: 5 },
            { user: "Amanda C.", text: "Experiência única. O menu degustação surpreende a cada prato.", stars: 5 }
        ],
        priceLevel: "$$",
        instagram: "@acasadoporcobar",
        whatsapp: "+551130584394",
        lat: -23.5396,
        lng: -46.6333
    },
    {
        name: "Outback Steakhouse",
        cuisine: "Gourmet",
        country: "Brasil",
        rating: 4.4,
        image: "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=1000",
        feedback: "O clássico Bloomin' Onion e o Wellington de carne são irresistíveis. Ambiente descontraído e porções generosas.",
        address: "Av. Paulista, 900 - Bela Vista, São Paulo, SP, Brasil",
        hours: "12:00 - 23:00",
        dishImages: [
            "https://images.unsplash.com/photo-1529193591184-b1d58069ecdd?q=80&w=400",
            "https://images.unsplash.com/photo-1432139509613-5c4255a78e03?q=80&w=400"
        ],
        reviews: [
            { user: "Lucas F.", text: "O Bloomin' Onion é indispensável. Melhor entrada da cidade!", stars: 5 },
            { user: "Priscila M.", text: "Costelinha baby ribs no ponto perfeito e molho BBQ incrível.", stars: 4 }
        ],
        priceLevel: "$$",
        instagram: "@outbackbrasil",
        whatsapp: "+5511999999901",
        lat: -23.5612,
        lng: -46.6565
    },
    {
        name: "Madero Steak House",
        cuisine: "Gourmet",
        country: "Brasil",
        rating: 4.6,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1000",
        feedback: "O melhor hambúrguer artesanal do Brasil, feito com blend de carnes nobres e ingredientes selecionados.",
        address: "Av. Nações Unidas, 3003 - Santo André, SP, Brasil",
        hours: "11:30 - 23:00",
        dishImages: [
            "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=400",
            "https://images.unsplash.com/photo-1550547660-d9450f859349?q=80&w=400"
        ],
        reviews: [
            { user: "Rafael B.", text: "O hambúrguer do Madero não tem igual. Blend exclusivo e muito suculento.", stars: 5 },
            { user: "Carla T.", text: "Ambiente sofisticado e atendimento cinco estrelas. Voltarei sempre!", stars: 5 }
        ],
        priceLevel: "$$",
        instagram: "@maderohamburguer",
        whatsapp: "+5541999999902",
        lat: -23.6630,
        lng: -46.5278
    },
    {
        name: "Coco Bambu",
        cuisine: "Brasileira",
        country: "Brasil",
        rating: 4.5,
        image: "https://images.unsplash.com/photo-1534080564583-6be75777b70a?q=80&w=1000",
        feedback: "Frutos do mar frescos servidos em porções fartas. A lagosta ao alho é o prato mais pedido da casa.",
        address: "Av. Beira Mar, 4260 - Mucuripe, Fortaleza, CE, Brasil",
        hours: "11:30 - 23:30",
        dishImages: [
            "https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=400",
            "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=400"
        ],
        reviews: [
            { user: "Marina L.", text: "A lagosta ao alho é simplesmente divina. Porção enorme e saborosa!", stars: 5 },
            { user: "João V.", text: "Melhor restaurante de frutos do mar do Nordeste, sem dúvida.", stars: 5 }
        ],
        priceLevel: "$$$",
        instagram: "@cocobambuoficial",
        whatsapp: "+5585999999903",
        lat: -3.7269,
        lng: -38.4804
    },
    {
        name: "Fogo de Chão",
        cuisine: "Brasileira",
        country: "Brasil",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=1000",
        feedback: "O melhor rodízio de carnes premium do Brasil. Picanha, costela e cordeiro servidos na brasa direto à mesa.",
        address: "Av. Santos Dumont, 1500 - São Paulo, SP, Brasil",
        hours: "12:00 - 00:00",
        dishImages: [
            "https://images.unsplash.com/photo-1432139509613-5c4255a78e03?q=80&w=400",
            "https://images.unsplash.com/photo-1560053608-13721e0d69e8?q=80&w=400"
        ],
        reviews: [
            { user: "Eduardo C.", text: "A picanha do Fogo de Chão derrete na boca. Qualidade imbatível.", stars: 5 },
            { user: "Beatriz P.", text: "Salada de vinagrete e a polenta frita são destaque. Serviço impecável.", stars: 5 }
        ],
        priceLevel: "$$$",
        instagram: "@fogodechao",
        whatsapp: "+5511999999904",
        lat: -23.5489,
        lng: -46.6388
    },
    {
        name: "Churrascaria Plataforma",
        cuisine: "Brasileira",
        country: "Brasil",
        rating: 4.6,
        image: "https://dynamic-media-cdn.tripadvisor.com/media/photo-o/2e/c4/13/80/espaco-interno.jpg?w=900&h=500&s=1",
        feedback: "Ícone da gastronomia carioca com mais de 50 anos de tradição. Churrasco autêntico carioca em espaço elegante.",
        address: "Rua Adalberto Ferreira, 32 - Leblon, Rio de Janeiro, RJ, Brasil",
        hours: "12:00 - 00:00",
        dishImages: [
            "https://images.unsplash.com/photo-1574484284002-952d92456975?q=80&w=400",
            "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?q=80&w=400"
        ],
        reviews: [
            { user: "Fernanda R.", text: "Tradição e qualidade incontestáveis. A melhor churrascaria do Rio.", stars: 5 },
            { user: "André M.", text: "Ambiente elegante e carnes de corte impecável. Experiência única.", stars: 5 }
        ],
        priceLevel: "$$$",
        instagram: "@churrascariaplataforma",
        whatsapp: "+552122749090",
        lat: -22.9839,
        lng: -43.2267
    },
    {
        name: "Olivetto Ristorante",
        cuisine: "Italiana",
        country: "Brasil",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?q=80&w=1000",
        feedback: "A melhor culinária italiana de São Paulo. Massas artesanais, trufas e vinhos selecionados num ambiente sofisticado.",
        address: "Alameda Santos, 1861 - Cerqueira César, São Paulo, SP, Brasil",
        hours: "12:00 - 15:00, 19:00 - 23:30",
        dishImages: [
            "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=400",
            "https://images.unsplash.com/photo-1595295333158-4742f28fbd85?q=80&w=400"
        ],
        reviews: [
            { user: "Camila B.", text: "O tagliatelle de tartufo é extraordinário. A melhor massa de SP.", stars: 5 },
            { user: "Paulo S.", text: "Ambiente de alto padrão com carta de vinhos italiana excepcional.", stars: 5 }
        ],
        priceLevel: "$$$$",
        instagram: "@olivettoristorante",
        whatsapp: "+551130637396",
        lat: -23.5611,
        lng: -46.6588
    }
];

const restaurantList = document.getElementById('restaurant-list');
const filterBtns = document.querySelectorAll('.filter-btn');
const countryFilter = document.getElementById('country-filter');
const searchInput = document.getElementById('search-input');
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');

// Tab Logic
const navTabs = document.querySelectorAll('.nav-tab');
const tabContents = document.querySelectorAll('.tab-content');

// Modal Elements
const detailsModal = document.getElementById('details-modal');
const modalOverlay = document.getElementById('modal-overlay');
const authModal = document.getElementById('auth-modal');
const loginTrigger = document.getElementById('login-trigger');
const closeAuthModal = document.getElementById('close-auth-modal');
const authTabs = document.querySelectorAll('.auth-tab');
const authFormContainers = document.querySelectorAll('.auth-form-container');
const googleLoginBtn = document.getElementById('google-login-btn');
const facebookLoginBtn = document.getElementById('facebook-login-btn');
const appleLoginBtn = document.getElementById('apple-login-btn');
const recoverPassLink = document.getElementById('recover-pass-link');
const openFeedbackBtn = document.getElementById('open-feedback-btn');
const feedbackModal = document.getElementById('feedback-modal');
const closeFeedbackModalBtn = document.getElementById('close-feedback-modal');
const feedbackForm = document.getElementById('feedback-form');
const feedbackMessage = document.getElementById('feedback-message');
const feedbackStars = document.querySelectorAll('#feedback-stars .star');
const feedbackRatingInput = document.getElementById('feed-rating');
const feedbackRestaurantSelect = document.getElementById('feed-restaurant');

// Telefone Formatter (Mask)
const regPhone = document.getElementById('reg-phone');
if (regPhone) {
    regPhone.addEventListener('input', (e) => {
        let value = e.target.value.replace(/\D/g, '');
        const len = value.length;
        if (len === 0) {
            e.target.value = '';
        } else if (len <= 2) {
            e.target.value = `(${value}`;
        } else if (len <= 6) {
            e.target.value = `(${value.slice(0, 2)}) ${value.slice(2)}`;
        } else if (len <= 10) {
            e.target.value = `(${value.slice(0, 2)}) ${value.slice(2, 6)}-${value.slice(6)}`;
        } else {
            e.target.value = `(${value.slice(0, 2)}) ${value.slice(2, 7)}-${value.slice(7, 11)}`;
        }
    });
}

// Hamburger Menu Logic
if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
    });
}

function openDetails(restaurant) {
    const modalContent = document.getElementById('modal-body');
    
    let dishPhotosHTML = '';
    restaurant.dishImages.forEach(img => {
        dishPhotosHTML += `<img src="${img}" alt="Prato do ${restaurant.name}" class="dish-photo">`;
    });

    let reviewsHTML = '';
    restaurant.reviews.forEach(rev => {
        reviewsHTML += `
            <div class="review-item">
                <div class="review-header">
                    <strong>${rev.user}</strong>
                    <span class="review-stars">${'★'.repeat(rev.stars)}</span>
                </div>
                <p>${rev.text}</p>
            </div>
        `;
    });

    modalContent.innerHTML = `
        <div class="modal-header-img" style="background-image: url('${restaurant.image}')">
            <button class="close-modal" id="close-modal">&times;</button>
        </div>
        <div class="modal-info">
            <span class="cuisine-tag">${restaurant.cuisine}</span>
            <h2>${restaurant.name}</h2>
            <div class="modal-stats">
                <span>⭐ ${restaurant.rating}</span>
                <span class="price-tag">${restaurant.priceLevel}</span>
                <span>📅 ${restaurant.hours}</span>
            </div>
            <p class="modal-address">📍 ${restaurant.address}</p>
            
            <div class="modal-socials">
                <a href="https://instagram.com/${restaurant.instagram.replace('@', '')}" target="_blank" class="social-link insta">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/e/e7/Instagram_logo_2016.svg" alt="Instagram">
                    <span>${restaurant.instagram}</span>
                </a>
                <a href="https://wa.me/${restaurant.whatsapp.replace(/\D/g, '')}" target="_blank" class="social-link whats">
                    <img src="https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg" alt="WhatsApp">
                    <span>Contato WhatsApp</span>
                </a>
            </div>

            <div class="modal-section">
                <h3>Galeria de Pratos</h3>
                <div class="dish-gallery">${dishPhotosHTML}</div>
            </div>

            <div class="modal-section" id="modal-map-section">
                <h3>Localização</h3>
                <div class="modal-map-wrapper">
                    <iframe class="modal-iframe" src="https://maps.google.com/maps?q=${encodeURIComponent(restaurant.address)}&t=&z=15&ie=UTF8&iwloc=&output=embed" allowfullscreen="" loading="lazy"></iframe>
                </div>
            </div>

            <div class="modal-actions">
                <button class="modal-map-btn" id="modal-scroll-map">📍 Ver no Mapa</button>
                <button class="modal-reserve-btn" id="modal-reserve-now">Reservar Mesa Agora</button>
            </div>
        </div>
    `;

    detailsModal.classList.add('active');
    modalOverlay.classList.add('active');

    // Close Modal Event
    document.getElementById('close-modal').addEventListener('click', closeDetails);
    
    // Scroll to Map Action
    document.getElementById('modal-scroll-map').addEventListener('click', () => {
        document.getElementById('modal-map-section').scrollIntoView({ behavior: 'smooth' });
    });

    // Direct Reservation Action
    document.getElementById('modal-reserve-now').addEventListener('click', () => {
        closeDetails();
        document.querySelector('[data-tab="reservations-tab"]').click();
        const resSelect = document.getElementById('res-restaurant');
        resSelect.value = restaurant.name;
    });
}

function closeDetails() {
    detailsModal.classList.remove('active');
    modalOverlay.classList.remove('active');
}

// Auth Modal Logic
function openAuth() {
    authModal.classList.add('active');
    modalOverlay.classList.add('active');
}

function closeAuth() {
    authModal.classList.remove('active');
    if (!detailsModal.classList.contains('active') && !paymentModal.classList.contains('active')) {
        modalOverlay.classList.remove('active');
    }
}

loginTrigger.addEventListener('click', () => {
    // Fechar menu mobile ao abrir auth
    hamburger.classList.remove('active');
    navLinks.classList.remove('active');
    openAuth();
});
closeAuthModal.addEventListener('click', closeAuth);

authTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        authTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        
        const target = tab.getAttribute('data-auth');
        authFormContainers.forEach(container => {
            container.classList.remove('active');
            if (container.id === `${target}-form-container`) {
                container.classList.add('active');
            }
        });
    });
});

let currentUserEmail = null;

function handleSocialLogin(provider, email, button) {
    if (!button) return;
    const originalText = button.innerHTML;
    button.innerHTML = `Conectando ao ${provider}...`;
    setTimeout(() => {
        button.innerHTML = 'Sucesso!';
        currentUserEmail = email;
        setTimeout(() => {
            closeAuth();
            loginTrigger.textContent = 'Olá, Gourmet';
            button.innerHTML = originalText;
        }, 1000);
    }, 1500);
}

if (googleLoginBtn) {
    googleLoginBtn.addEventListener('click', () => handleSocialLogin('Google', 'usuario@google.com', googleLoginBtn));
}
if (facebookLoginBtn) {
    facebookLoginBtn.addEventListener('click', () => handleSocialLogin('Facebook', 'usuario@facebook.com', facebookLoginBtn));
}
if (appleLoginBtn) {
    appleLoginBtn.addEventListener('click', () => handleSocialLogin('Apple', 'usuario@icloud.com', appleLoginBtn));
}

function openFeedback() {
    if (feedbackModal) {
        feedbackModal.classList.add('active');
        modalOverlay.classList.add('active');
    }
}

function closeFeedback() {
    if (feedbackModal) {
        feedbackModal.classList.remove('active');
        if (!detailsModal.classList.contains('active') && !paymentModal.classList.contains('active') && !authModal.classList.contains('active')) {
            modalOverlay.classList.remove('active');
        }
    }
}

if (openFeedbackBtn) {
    openFeedbackBtn.addEventListener('click', openFeedback);
}
if (closeFeedbackModalBtn) {
    closeFeedbackModalBtn.addEventListener('click', closeFeedback);
}
if (feedbackStars) {
    feedbackStars.forEach(star => {
        star.addEventListener('click', () => {
            const value = star.getAttribute('data-value');
            if (feedbackRatingInput) feedbackRatingInput.value = value;
            feedbackStars.forEach(s => s.style.color = '#ccc');
            for (let i = 0; i < value; i++) {
                feedbackStars[i].style.color = '#F1C40F';
            }
        });
    });
}
if (feedbackForm) {
    feedbackForm.addEventListener('submit', (e) => {
        e.preventDefault();
        if (!feedbackRatingInput || !feedbackRatingInput.value) {
            feedbackMessage.style.display = 'block';
            feedbackMessage.textContent = 'Por favor, selecione uma avaliação de 1 a 5 estrelas.';
            feedbackMessage.className = 'booking-message error-message';
            return;
        }
        feedbackMessage.style.display = 'block';
        feedbackMessage.textContent = 'Agradecemos seu Feedback!!';
        feedbackMessage.className = 'booking-message success-message';
        feedbackForm.reset();
        feedbackStars.forEach(s => s.style.color = '#ccc');
        if (feedbackRatingInput) feedbackRatingInput.value = '';
        setTimeout(() => {
            feedbackMessage.style.display = 'none';
            feedbackMessage.className = 'booking-message';
            closeFeedback();
        }, 4000);
    });
}
if (recoverPassLink) {
    recoverPassLink.addEventListener('click', (e) => {
        e.preventDefault();
        const recoveryMessage = document.getElementById('recovery-message');
        if (recoveryMessage) {
            recoveryMessage.style.display = 'block';
            recoveryMessage.textContent = 'Enviamos um email teste******@gmail.com para recuperação de senha';
            recoveryMessage.className = 'booking-message success-message';
            setTimeout(() => {
                recoveryMessage.style.display = 'none';
            }, 5000);
        }
    });
}

// Google Login Simulation
document.getElementById('login-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    currentUserEmail = document.getElementById('login-email').value; // Captura o email
    btn.textContent = 'Entrando...';
    setTimeout(() => {
        closeAuth();
        loginTrigger.textContent = 'Olá, Gourmet';
        btn.textContent = 'Entrar';
    }, 1200);
});

document.getElementById('register-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = e.target.querySelector('button');
    const email = document.getElementById('reg-email').value;
    const phone = document.getElementById('reg-phone').value;
    const pass = document.getElementById('reg-pass').value;
    const confirmPass = document.getElementById('reg-confirm-pass').value;
    const registerMessage = document.getElementById('register-message');

    // Reset register message
    if (registerMessage) {
        registerMessage.style.display = 'none';
        registerMessage.className = 'booking-message';
        registerMessage.textContent = '';
    }

    // Validação de telefone
    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 10 || phoneDigits.length > 11) {
        if (registerMessage) {
            registerMessage.style.display = 'block';
            registerMessage.className = 'booking-message error-message';
            registerMessage.textContent = 'Por favor, insira um número de telefone válido com DDD.';
        }
        return;
    }

    // Validação de senhas iguais
    if (pass !== confirmPass) {
        if (registerMessage) {
            registerMessage.style.display = 'block';
            registerMessage.className = 'booking-message error-message';
            registerMessage.textContent = 'As senhas não coincidem. Por favor, tente novamente.';
        }
        return;
    }

    currentUserEmail = email; // Captura o email
    btn.textContent = 'Criando Conta...';
    btn.disabled = true;

    setTimeout(() => {
        if (registerMessage) {
            registerMessage.style.display = 'block';
            registerMessage.className = 'booking-message success-message';
            registerMessage.textContent = 'Conta criada com sucesso!';
        }
        
        setTimeout(() => {
            closeAuth();
            loginTrigger.textContent = 'Olá, Gourmet';
            btn.textContent = 'Criar Conta';
            btn.disabled = false;
            if (registerMessage) {
                registerMessage.style.display = 'none';
            }
            e.target.reset();
        }, 1500);
    }, 1200);
});

modalOverlay.addEventListener('click', closeDetails);

navTabs.forEach(tab => {
    tab.addEventListener('click', () => {
        // Fechar menu mobile ao clicar
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');

        navTabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');

        const target = tab.getAttribute('data-tab');
        tabContents.forEach(content => {
            content.classList.remove('active');
            if (content.id === target) {
                content.classList.add('active');
            }
        });
    });
});

// Reservation Logic
const resSelect = document.getElementById('res-restaurant');
const bookingForm = document.getElementById('booking-form');
const bookingMessage = document.getElementById('booking-message');
const applyCouponBtn = document.getElementById('apply-coupon-btn');
const resCouponInput = document.getElementById('res-coupon');
const couponMessage = document.getElementById('coupon-message');
const plangoLogo = document.getElementById('plango-logo');
const resTableSelect = document.getElementById('res-table');
const resDateInput = document.getElementById('res-date');
const resTimeInput = document.getElementById('res-time');

// Sistema de reservas — armazena mesas já reservadas
// Formato: { restaurante: { "data|horario": [mesasReservadas] } }
let reservations = JSON.parse(localStorage.getItem('flavorRouteReservations') || '{}');
// Sistema de fila de espera — armazena pessoas na fila
// Formato: { restaurante: { "data|horario": [nomesNaFila] } }
let waitlist = JSON.parse(localStorage.getItem('flavorRouteWaitlist') || '{}');

// Adicionar algumas reservas iniciais de exemplo para demonstração
function initSampleReservations() {
    if (!localStorage.getItem('flavorRouteReservationsInitV3')) {
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];
        const tomorrowDate = new Date(today);
        tomorrowDate.setDate(today.getDate() + 1);
        const tomorrowStr = tomorrowDate.toISOString().split('T')[0];

        // Cria array de 1 a 25 para ocupar todas as mesas de Sukiyabashi Jiro na demonstração
        const all25Tables = Array.from({ length: 25 }, (_, i) => i + 1);

        reservations = {
            "Le Jules Verne": {
                [`${todayStr}|19:00`]: [1, 3, 5],
                [`${tomorrowStr}|20:00`]: [2, 4, 7]
            },
            "Osteria Francescana": {
                [`${todayStr}|20:00`]: [1, 2, 6, 8, 12, 15],
                [`${tomorrowStr}|12:30`]: [3, 5, 11]
            },
            "Sukiyabashi Jiro": {
                [`${todayStr}|11:30`]: all25Tables, // 25 mesas ocupadas para ativar fila de espera
                [`${tomorrowStr}|17:30`]: [1, 6, 9, 14, 18]
            },
            "D.O.M.": {
                [`${todayStr}|19:00`]: [2, 4, 6, 8, 10, 12, 14, 16, 18, 20],
                [`${tomorrowStr}|12:00`]: [1, 3, 5, 7, 9]
            },
            "Belcanto": {
                [`${todayStr}|19:00`]: [1, 5, 7, 9, 13, 17]
            },
            "Central Restaurante": {
                [`${tomorrowStr}|19:45`]: [2, 3, 4, 8, 12]
            }
        };
        localStorage.setItem('flavorRouteReservations', JSON.stringify(reservations));
        localStorage.setItem('flavorRouteReservationsInitV3', 'true');
    }

    if (!localStorage.getItem('flavorRouteWaitlistInitV3')) {
        const today = new Date();
        const todayStr = today.toISOString().split('T')[0];

        // Adiciona 4 pessoas na fila de espera do Sukiyabashi Jiro
        waitlist = {
            "Sukiyabashi Jiro": {
                [`${todayStr}|11:30`]: ["Ana Silva", "Bruno Costa", "Carlos Souza", "Diana Lima"]
            }
        };
        localStorage.setItem('flavorRouteWaitlist', JSON.stringify(waitlist));
        localStorage.setItem('flavorRouteWaitlistInitV3', 'true');
    }
}

initSampleReservations();

function saveReservations() {
    localStorage.setItem('flavorRouteReservations', JSON.stringify(reservations));
}

function saveWaitlist() {
    localStorage.setItem('flavorRouteWaitlist', JSON.stringify(waitlist));
}

// Registra uma nova reserva de mesa
function addReservation(restaurantName, date, time, tableNum) {
    if (!reservations[restaurantName]) {
        reservations[restaurantName] = {};
    }
    const key = `${date}|${time}`;
    if (!reservations[restaurantName][key]) {
        reservations[restaurantName][key] = [];
    }
    if (!reservations[restaurantName][key].includes(tableNum)) {
        reservations[restaurantName][key].push(tableNum);
    }
    saveReservations();
}

// Adiciona pessoa à fila de espera
function addToWaitlist(restaurantName, date, time, userName) {
    if (!waitlist[restaurantName]) {
        waitlist[restaurantName] = {};
    }
    const key = `${date}|${time}`;
    if (!waitlist[restaurantName][key]) {
        waitlist[restaurantName][key] = [];
    }
    waitlist[restaurantName][key].push(userName);
    saveWaitlist();
}

// Retorna lista de mesas reservadas para restaurante/data/hora
function getReservedTables(restaurantName, date, time) {
    if (!reservations[restaurantName]) return [];
    const key = `${date}|${time}`;
    return reservations[restaurantName][key] || [];
}

// Retorna lista de pessoas na fila de espera
function getWaitlist(restaurantName, date, time) {
    if (!waitlist[restaurantName]) return [];
    const key = `${date}|${time}`;
    return waitlist[restaurantName][key] || [];
}

// Atualiza o select de mesas com base no restaurante/data/hora selecionados
function updateTableAvailability() {
    const restaurant = resSelect.value;
    const date = resDateInput.value;
    const time = resTimeInput.value;

    // Limpar select de mesas
    resTableSelect.innerHTML = '<option value="" disabled selected>Selecionar mesa</option>';

    // Remover info anterior se existir
    const existingInfo = document.querySelector('.table-status-info');
    if (existingInfo) existingInfo.remove();

    const reservedTables = (restaurant && date && time) ? getReservedTables(restaurant, date, time) : [];
    let availableCount = 0;
    let reservedCount = 0;
    const totalTables = 25; // Modificado para 25 mesas

    for (let i = 1; i <= totalTables; i++) {
        const option = document.createElement('option');
        option.value = i;
        if (reservedTables.includes(i)) {
            option.textContent = `Mesa ${String(i).padStart(2, '0')} — ❌ Reservada`;
            option.disabled = true;
            option.classList.add('reserved-table');
            reservedCount++;
        } else {
            option.textContent = `Mesa ${String(i).padStart(2, '0')} — ✅ Disponível`;
            availableCount++;
        }
        resTableSelect.appendChild(option);
    }

    // Se todas estiverem indisponíveis, adiciona a opção de Entrar na Fila
    if (restaurant && date && time && availableCount === 0) {
        const option = document.createElement('option');
        option.value = 'queue';
        option.textContent = `Entrar na Fila de Espera`;
        option.selected = true; // Seleciona automaticamente
        resTableSelect.appendChild(option);
    }

    // Mostrar info de disponibilidade abaixo do select
    if (restaurant && date && time) {
        const infoDiv = document.createElement('div');
        infoDiv.className = 'table-status-info';
        
        if (availableCount === 0) {
            const queue = getWaitlist(restaurant, date, time);
            const queueSize = queue.length;
            infoDiv.innerHTML = `<span class="reserved-count">Todas as mesas reservadas!</span> · <span class="waitlist-count">${queueSize} ${queueSize === 1 ? 'pessoa' : 'pessoas'} à sua frente na fila</span>`;
        } else {
            infoDiv.innerHTML = `<span class="available-count">${availableCount} mesas livres</span> · <span class="reserved-count">${reservedCount} mesas reservadas</span>`;
        }
        resTableSelect.parentNode.appendChild(infoDiv);
    }
}

// Listeners para atualizar mesas quando mudar restaurante, data ou hora
resSelect.addEventListener('change', updateTableAvailability);
resDateInput.addEventListener('change', updateTableAvailability);
resTimeInput.addEventListener('change', updateTableAvailability);

function populateRestaurantSelect() {
    restaurants.forEach(res => {
        const option = document.createElement('option');
        option.value = res.name;
        option.textContent = res.name;
        resSelect.appendChild(option);
    });
}

function populateFeedbackRestaurantSelect() {
    if (!feedbackRestaurantSelect) return;
    feedbackRestaurantSelect.innerHTML = '<option value="" disabled selected>Selecione o restaurante</option>';
    restaurants.forEach(res => {
        const option = document.createElement('option');
        option.value = res.name;
        option.textContent = res.name;
        feedbackRestaurantSelect.appendChild(option);
    });
}

// Coupon Logic
let isDiscountApplied = false;

if (applyCouponBtn) {
    applyCouponBtn.addEventListener('click', () => {
        const code = resCouponInput.value.trim().toUpperCase();
        
        if (code === 'GOROUTE') {
            isDiscountApplied = true;
            couponMessage.textContent = 'Parceria PLANGO ativada! Desconto de 20% aplicado à sua reserva.';
            couponMessage.className = 'coupon-message success';
            if (plangoLogo) plangoLogo.classList.add('active');
            
            // Visual feedback
            resCouponInput.style.borderColor = '#2ecc71';
        } else if (code === '') {
            couponMessage.textContent = 'Por favor, digite um cupom.';
            couponMessage.className = 'coupon-message error';
            if (plangoLogo) plangoLogo.classList.remove('active');
        } else {
            isDiscountApplied = false;
            couponMessage.textContent = 'Cupom inválido.';
            couponMessage.className = 'coupon-message error';
            resCouponInput.style.borderColor = 'var(--glass-border)';
            if (plangoLogo) plangoLogo.classList.remove('active');
        }
    });
}

const paymentModal = document.getElementById('payment-modal');
const closePaymentModalBtn = document.getElementById('close-payment-modal');
const paymentMethodBtns = document.querySelectorAll('.payment-method-btn');
const paymentDetailsContainer = document.getElementById('payment-details-container');
const creditForm = document.getElementById('credit-form');
const pixInfo = document.getElementById('pix-info');
const confirmPaymentBtn = document.getElementById('confirm-payment-btn');

let currentReservationData = {};

bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('res-name').value;
    const restaurant = resSelect.value;
    const date = resDateInput.value;
    const time = resTimeInput.value;
    const tableVal = resTableSelect.value;
    
    currentReservationData = { name, restaurant, date, time, tableVal };

    if (tableVal === 'queue') {
        // Se for fila de espera, registra diretamente sem exigir pagamento
        const queue = getWaitlist(restaurant, date, time);
        const queueSize = queue.length;

        addToWaitlist(restaurant, date, time, name);

        // Mostrar mensagem de sucesso da fila de espera
        bookingMessage.style.display = 'block';
        bookingMessage.innerHTML = `<strong>Fila de Espera!</strong> Você entrou na fila de espera para o <strong>${restaurant}</strong>. Atualmente há <strong>${queueSize} ${queueSize === 1 ? 'pessoa' : 'pessoas'} à sua frente</strong>.`;
        bookingMessage.className = 'booking-message success-message';
        
        bookingForm.reset();
        isDiscountApplied = false;
        if (couponMessage) couponMessage.textContent = '';
        if (resCouponInput) resCouponInput.style.borderColor = 'var(--glass-border)';
        if (plangoLogo) plangoLogo.classList.remove('active');

        // Resetar select de mesas
        updateTableAvailability();

        // Remover info de status
        const existingInfo = document.querySelector('.table-status-info');
        if (existingInfo) existingInfo.remove();

        setTimeout(() => {
            bookingMessage.style.display = 'none';
            bookingMessage.className = 'booking-message';
        }, 6000);
    } else {
        // Abrir modal de pagamento
        paymentModal.classList.add('active');
        modalOverlay.classList.add('active');
    }
});

function closePaymentModal() {
    paymentModal.classList.remove('active');
    // Só remover overlay se o detailsModal também não estiver aberto
    if (!detailsModal.classList.contains('active')) {
        modalOverlay.classList.remove('active');
    }
    // Resetar estado do modal de pagamento
    paymentMethodBtns.forEach(b => b.classList.remove('active'));
    paymentDetailsContainer.style.display = 'none';
    creditForm.style.display = 'none';
    pixInfo.style.display = 'none';
    confirmPaymentBtn.style.display = 'none';
}

closePaymentModalBtn.addEventListener('click', closePaymentModal);

// Permitir fechar os modais pelo overlay
modalOverlay.addEventListener('click', () => {
    if (paymentModal.classList.contains('active')) {
        closePaymentModal();
    }
    if (authModal.classList.contains('active')) {
        closeAuth();
    }
    if (detailsModal.classList.contains('active')) {
        closeDetails();
    }
    if (feedbackModal.classList.contains('active')) {
        closeFeedback();
    }
});

paymentMethodBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        paymentMethodBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        
        const method = btn.getAttribute('data-method');
        paymentDetailsContainer.style.display = 'block';
        confirmPaymentBtn.style.display = 'block';
        
        if (method === 'credit') {
            creditForm.style.display = 'block';
            pixInfo.style.display = 'none';
        } else if (method === 'pix') {
            creditForm.style.display = 'none';
            pixInfo.style.display = 'block';
        }
    });
});

confirmPaymentBtn.addEventListener('click', () => {
    // Simular processamento
    confirmPaymentBtn.textContent = 'Processando...';
    setTimeout(() => {
        confirmPaymentBtn.textContent = 'Finalizar Reserva';
        closePaymentModal();

        // Registrar a reserva da mesa no sistema
        const reservedRestaurant = currentReservationData.restaurant;
        const reservedDate = currentReservationData.date;
        const reservedTime = currentReservationData.time;
        const reservedTable = parseInt(currentReservationData.tableVal);
        if (reservedRestaurant && reservedDate && reservedTime && reservedTable) {
            addReservation(reservedRestaurant, reservedDate, reservedTime, reservedTable);
        }
        
        // Mostrar mensagem de sucesso original
        bookingMessage.style.display = 'block';
        const emailDestino = currentUserEmail ? ` para <strong>${currentUserEmail}</strong>` : '';
        bookingMessage.innerHTML = `<strong>Sucesso!</strong> Sua reserva foi confirmada. Um email de confirmação foi enviado${emailDestino}. Acesse o email para comprovar a reserva no local.`;
        bookingMessage.className = 'booking-message success-message';
        
        bookingForm.reset();
        isDiscountApplied = false;
        if (couponMessage) couponMessage.textContent = '';
        if (resCouponInput) resCouponInput.style.borderColor = 'var(--glass-border)';
        if (plangoLogo) plangoLogo.classList.remove('active');

        // Resetar select de mesas
        updateTableAvailability();

        // Remover info de status
        const existingInfo = document.querySelector('.table-status-info');
        if (existingInfo) existingInfo.remove();

        setTimeout(() => {
            bookingMessage.style.display = 'none';
            bookingMessage.className = 'booking-message';
        }, 5000);
    }, 1500);
});

// Map Integration
const googleMap = document.getElementById('google-map');
const mapPlaceholder = document.getElementById('map-placeholder');

function updateMap(address) {
    if (!address) return;
    
    const encodedAddress = encodeURIComponent(address);
    const mapUrl = `https://www.google.com/maps/embed/v1/place?key=AIzaSyA_NOT_A_REAL_KEY&q=${encodedAddress}`;
    // Nota: Como não temos uma chave real aqui, usaremos o formato de busca comum que não exige key para demonstração simples (ou o formato q=)
    const simpleMapUrl = `https://maps.google.com/maps?q=${encodedAddress}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
    
    mapPlaceholder.style.display = 'none';
    googleMap.style.display = 'block';
    googleMap.src = simpleMapUrl;
}

// Função para renderizar os cards
function displayRestaurants(filteredList) {
    restaurantList.innerHTML = '';
    
    if (filteredList.length === 0) {
        restaurantList.innerHTML = '<p style="grid-column: 1/-1; text-align: center; color: var(--text-muted);">Nenhum restaurante encontrado.</p>';
        return;
    }

    filteredList.forEach(res => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <img src="${res.image}" alt="${res.name}" class="card-img" onerror="this.onerror=null; this.src='https://picsum.photos/seed/' + encodeURIComponent('${res.name}') + '/400/300';">
            <div class="card-content">
                <span class="cuisine-tag">${res.cuisine}</span>
                <h3>${res.name}</h3>
                <div class="rating">
                    ${'★'.repeat(Math.floor(res.rating))} 
                    <span style="color: var(--text-muted); font-size: 0.9rem;">${res.rating}</span>
                    <span class="price-indicator">${res.priceLevel}</span>
                </div>
                <p class="feedback">"${res.feedback}"</p>
            </div>
        `;
        
        card.addEventListener('click', () => {
            updateMap(res.address);
            openDetails(res);
            // Em dispositivos móveis, rolar até o mapa (opcional agora com o modal aberto)
            if (window.innerWidth <= 1100) {
                document.querySelector('.map-container').scrollIntoView({ behavior: 'smooth' });
            }
        });
        
        restaurantList.appendChild(card);
    });
}

// Filter State
let currentCuisine = 'all';
let currentCountry = 'all';
let currentSearch = '';

function applyFilters() {
    const filtered = restaurants.filter(res => {
        const matchesCuisine = currentCuisine === 'all' || res.cuisine === currentCuisine;
        const matchesCountry = currentCountry === 'all' || res.country === currentCountry;
        const matchesSearch = res.name.toLowerCase().includes(currentSearch) || 
                              res.cuisine.toLowerCase().includes(currentSearch) ||
                              res.country.toLowerCase().includes(currentSearch);
        
        return matchesCuisine && matchesCountry && matchesSearch;
    });
    
    displayRestaurants(filtered);
}

// Lógica de Filtro por Culinária
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        currentCuisine = btn.getAttribute('data-cuisine');
        applyFilters();
    });
});

// Lógica de Filtro por País
countryFilter.addEventListener('change', (e) => {
    currentCountry = e.target.value;
    applyFilters();
});

// Lógica de Busca
searchInput.addEventListener('input', (e) => {
    currentSearch = e.target.value.toLowerCase();
    applyFilters();
});

// Hero Interactivity: Parallax and Mouse Glow
function initHeroInteraction() {
    const hero = document.getElementById('hero');
    const heroBg = document.getElementById('hero-bg');
    const mouseGlow = document.getElementById('mouse-glow');

    if (!hero || !heroBg || !mouseGlow) return;

    hero.addEventListener('mousemove', (e) => {
        const { width, height, left, top } = hero.getBoundingClientRect();
        const x = e.clientX - left;
        const y = e.clientY - top;

        // Mouse Glow Position
        mouseGlow.style.background = `radial-gradient(circle at ${x}px ${y}px, rgba(230, 126, 34, 0.4) 0%, transparent 50%)`;

        // Parallax Effect
        const moveX = (x - width / 2) / width * 20; // Move up to 20px
        const moveY = (y - height / 2) / height * 20;

        heroBg.style.transform = `translate(${moveX}px, ${moveY}px) scale(1.1)`;
    });

    hero.addEventListener('mouseleave', () => {
        heroBg.style.transform = `translate(0, 0) scale(1.1)`;
    });
}

// Welcome Slideshow
function initWelcomeSlideshow() {
    const slideshowContainer = document.getElementById('welcome-slideshow');
    const dotsContainer = document.getElementById('slide-dots');
    if (!slideshowContainer || !dotsContainer) return;

    // Pick top rated restaurants for the slideshow
    const topRestaurants = restaurants.sort((a, b) => b.rating - a.rating).slice(0, 5);
    
    topRestaurants.forEach((rest, index) => {
        // Create slide
        const slide = document.createElement('div');
        slide.className = `welcome-slide ${index === 0 ? 'active' : ''}`;
        
        const img = document.createElement('img');
        img.src = rest.image;
        img.alt = rest.name;
        
        const overlay = document.createElement('div');
        overlay.className = 'welcome-slide-overlay';
        
        const caption = document.createElement('div');
        caption.className = 'slide-caption';
        caption.innerHTML = `<strong>${rest.name}</strong> - ${rest.cuisine}`;
        
        slide.appendChild(img);
        slide.appendChild(overlay);
        slide.appendChild(caption);
        
        // Insert before dots container
        slideshowContainer.insertBefore(slide, dotsContainer);
        
        // Create dot
        const dot = document.createElement('div');
        dot.className = `slide-dot ${index === 0 ? 'active' : ''}`;
        dot.addEventListener('click', () => goToSlide(index));
        dotsContainer.appendChild(dot);
    });

    let currentSlide = 0;
    let slideInterval;

    function goToSlide(index) {
        const slides = slideshowContainer.querySelectorAll('.welcome-slide');
        const dots = dotsContainer.querySelectorAll('.slide-dot');
        
        slides[currentSlide].classList.remove('active');
        dots[currentSlide].classList.remove('active');
        
        currentSlide = index;
        
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
        
        resetInterval();
    }

    function nextSlide() {
        let next = currentSlide + 1;
        if (next >= topRestaurants.length) next = 0;
        goToSlide(next);
    }

    function resetInterval() {
        clearInterval(slideInterval);
        slideInterval = setInterval(nextSlide, 5000);
    }

    resetInterval();
}

// Geolocation Filter Logic
let userLocation = null;
let locationActive = false;

function initLocationFilter() {
    const locationBtn = document.getElementById('location-filter-btn');
    const statusDiv = document.getElementById('location-status');
    if (!locationBtn || !statusDiv) return;

    locationBtn.addEventListener('click', () => {
        if (locationActive) {
            // Disable location filter
            locationActive = false;
            userLocation = null;
            locationBtn.classList.remove('active');
            statusDiv.textContent = "";
            applyFilters();
            return;
        }

        if ("geolocation" in navigator) {
            statusDiv.textContent = "Obtendo sua localização...";
            statusDiv.style.color = "var(--text-muted)";
            
            // Ask for permission
            if (confirm("Gostaria de usar sua localização atual para encontrar restaurantes próximos?")) {
                navigator.geolocation.getCurrentPosition(
                    (position) => {
                        userLocation = {
                            lat: position.coords.latitude,
                            lng: position.coords.longitude
                        };
                        locationActive = true;
                        locationBtn.classList.add('active');
                        statusDiv.textContent = "📍 Filtrando restaurantes próximos a você.";
                        statusDiv.style.color = "#2ecc71";
                        applyFiltersLocation();
                    },
                    (error) => {
                        console.error("Erro de geolocalização:", error);
                        statusDiv.textContent = "Não foi possível obter a localização. Permissão negada ou erro.";
                        statusDiv.style.color = "#e74c3c";
                    }
                );
            } else {
                statusDiv.textContent = "Acesso à localização cancelado.";
            }
        } else {
            statusDiv.textContent = "Geolocalização não é suportada no seu navegador.";
            statusDiv.style.color = "#e74c3c";
        }
    });
}

// Calculate distance using Haversine formula
function calculateDistance(lat1, lon1, lat2, lon2) {
    const R = 6371; // Earth radius in km
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c; // Distance in km
}

function applyFiltersLocation() {
    if (!locationActive || !userLocation) {
        applyFilters();
        return;
    }

    // First apply regular filters
    const baseFiltered = restaurants.filter(res => {
        const matchesCuisine = currentCuisine === 'all' || res.cuisine === currentCuisine;
        const matchesCountry = currentCountry === 'all' || res.country === currentCountry;
        const matchesSearch = res.name.toLowerCase().includes(currentSearch) || 
                              res.cuisine.toLowerCase().includes(currentSearch) ||
                              res.country.toLowerCase().includes(currentSearch);
        return matchesCuisine && matchesCountry && matchesSearch;
    });

    // Then filter by distance (e.g. within 20km)
    // Since we mocked some locations, let's just sort them by distance and maybe show only top 5 closest
    const filteredWithDistance = baseFiltered.map(res => {
        let dist = Infinity;
        if (res.lat && res.lng) {
            dist = calculateDistance(userLocation.lat, userLocation.lng, res.lat, res.lng);
        }
        return { ...res, distance: dist };
    }).sort((a, b) => a.distance - b.distance);

    // Filter to those within 50km or just show closest if all are far
    const closeRestaurants = filteredWithDistance.filter(res => res.distance < 50);
    
    if (closeRestaurants.length > 0) {
        displayRestaurants(closeRestaurants);
    } else {
        // If none within 50km, just show top 3 closest
        displayRestaurants(filteredWithDistance.slice(0, 3));
        const statusDiv = document.getElementById('location-status');
        if (statusDiv) {
            statusDiv.textContent = "Nenhum restaurante muito próximo. Mostrando os mais próximos disponíveis.";
            statusDiv.style.color = "var(--primary-color)";
        }
    }
}

// Inicialização
window.addEventListener('DOMContentLoaded', () => {
    displayRestaurants(restaurants);
    populateRestaurantSelect();
    populateFeedbackRestaurantSelect();
    initHeroInteraction();
    initWelcomeSlideshow();
    initLocationFilter();
});
