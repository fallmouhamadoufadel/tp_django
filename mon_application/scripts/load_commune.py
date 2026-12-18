from django.contrib.gis.db import models
from django.contrib.gis.utils import LayerMapping
from pathlib import Path

from mon_application.models import Commune


layer_mapping = {
    'nom': 'NOM_COMM',
    'poly': 'POLYGON',
}

commune_shp = Path(__file__).parent / 'data' / 'Com_dept_Thies' / 'Limites_communes_thies.shp'
def run():
    print('Chargement des communes ...')
    LayerMapping(Commune, commune_shp, layer_mapping, transform=True).save(strict=False)
    print('Chargement terminé.')
