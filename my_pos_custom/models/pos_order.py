from odoo import models, fields

class PosOrder(models.Model):
    _inherit = 'pos.order'

    custom_note = fields.Char(string='Note personnalisée')