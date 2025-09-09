import { FullOffer } from "../types/offer";

export const offers: FullOffer[] = [
    {
        'id': 'emil-unique-1',
        'title': 'Sunny Loft in Berlin',
        'description': 'Bright and cozy loft in the heart of Berlin. Perfect for remote work and leisure.',
        'type': 'loft',
        'price': 420,
        'images': [
            '1.jpg',
            '2.jpg',
            '3.jpg'
        ],
        'city': {
            'name': 'Berlin',
            'location': {
                'latitude': 52.5200,
                'longitude': 13.4050,
                'zoom': 13
            }
        },
        'location': {
                'latitude': 52.5200,
                'longitude': 13.4050,
                'zoom': 16
        },
        'goods':[
            'Wi-Fi',
            'Coffee machine',
            'Balcony',
            'Dishwasher',
            'Washing machine'
        ],
        'host': {
            'isPro': false,
            'name': 'Emil',
            'avatarUrl': 'avatar-max.jpg'
        },
        'isPremium': true,
        'isFavorite': false,
        'rating': 4.7,
        'bedrooms': 1,
        'maxAdults': 2
    },
    {
        'id': 'emil-unique-2',
        'title': 'Modern Studio in Prague',
        'description': 'Minimalistic studio with a great view. Close to the city center and public transport.',
        'type': 'studio',
        'price': 310,
        'images': [
            '1.jpg',
            '2.jpg'
        ],
        'city': {
            'name': 'Prague',
            'location': {
                'latitude': 50.0755,
                'longitude': 14.4378,
                'zoom': 13
            }
        },
        'location': {
                'latitude': 50.0755,
                'longitude': 14.4378,
                'zoom': 16
        },
        'goods':[
            'Heating',
            'Wi-Fi',
            'Fridge',
            'Laptop friendly workspace'
        ],
        'host': {
            'isPro': true,
            'name': 'Anna',
            'avatarUrl': 'avatar-angelina.jpg'
        },
        'isPremium': false,
        'isFavorite': true,
        'rating': 4.9,
        'bedrooms': 1,
        'maxAdults': 2
    }
];