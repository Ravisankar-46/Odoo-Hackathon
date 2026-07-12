{
    "name": "EcoSphere ESG",
    "version": "1.0",
    "category": "Sustainability",
    "summary": "Enterprise ESG Operating System",
    "description": """
        EcoSphere ESG - Enterprise ESG Operating System
    """,
    "depends": [
        "base",
        "mail",
        "hr",
        "uom",
    ],
    "data": [
        "security/esg_security_groups.xml",
        "security/ir.model.access.csv",
        "security/esg_security_rules.xml",
        "views/esg_views.xml",
        "views/esg_menus.xml",
    ],
    "demo": [],
    "application": True,
    "installable": True,
    "license": "LGPL-3",
}
