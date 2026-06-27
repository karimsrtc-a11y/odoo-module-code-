{
    'name': 'Mon POS Personnalisé',
    'version': '19.0.1.0.0',
    'category': 'Point of Sale',
    'summary': 'Personnalisation du point de vente',
    'depends': ['point_of_sale'],
    'data': [
        'views/pos_order_views.xml',
    ],
    'assets': {
        'point_of_sale._assets_pos': [
            'my_pos_custom/static/src/js/pos_custom.js',
            'my_pos_custom/static/src/xml/pos_custom.xml',
            'my_pos_custom/static/src/css/pos_custom.css',
        ],
    },
    'installable': True,
    'application': False,
    'license': 'LGPL-3',
}