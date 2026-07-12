from odoo import models, fields, api


class ESGCarbonRecord(models.Model):
    _name = 'esg.carbon.record'
    _description = 'Carbon Record'
    _rec_name = 'record_date'
    _order = 'record_date DESC'

    record_date = fields.Date(required=True, default=fields.Date.today)
    source_type = fields.Selection([
        ('electricity', 'Electricity'),
        ('fuel', 'Fuel'),
        ('water', 'Water'),
        ('waste', 'Waste'),
        ('travel', 'Travel'),
    ], required=True)
    quantity = fields.Float(required=True)
    uom_id = fields.Many2one('uom.uom', string='Unit of Measure')
    carbon_factor = fields.Float(string='Carbon Factor', digits=(16, 6))
    carbon_footprint = fields.Float(
        string='Carbon Footprint', compute='_compute_carbon_footprint',
        store=True, digits=(16, 2))
    employee_id = fields.Many2one('hr.employee', string='Employee')
    department_id = fields.Many2one(
        'hr.department', string='Department',
        related='employee_id.department_id', store=True)
    company_id = fields.Many2one(
        'res.company', string='Company',
        default=lambda self: self.env.company)
    notes = fields.Text()

    _sql_constraints = [
        ('unique_record', 'UNIQUE(employee_id, record_date, source_type)',
         'A record for this employee on this date and source type already exists.'),
    ]

    @api.depends('quantity', 'carbon_factor')
    def _compute_carbon_footprint(self):
        for record in self:
            record.carbon_footprint = record.quantity * (record.carbon_factor or 0.0)
