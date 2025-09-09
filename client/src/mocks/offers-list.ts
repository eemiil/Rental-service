import { OffersList } from "../types/offer";

export const offersList: OffersList[] = [
     {
        'id': 'emil-unique-1',
        'title': 'Sunny Loft in Berlin',
        'type': 'loft',
        'price': 420,
        'previewImage':'apartment-01.jpg',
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
        'isPremium': true,
        'isFavorite': false,
        'rating': 4.7,
    },
    {
        'id': 'emil-unique-2',
        'title': 'Modern Studio in Prague',
        'type': 'studio',
        'price': 310,
        'previewImage':'apartment-02.jpg',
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
        'isPremium': false,
        'isFavorite': true,
        'rating': 4.9,
    }
];