from pyexpat import features  # noqa: F401

from django.contrib.gis import geometry  # noqa: F401
from django.core.serializers import json  # noqa: F401
from django.http import JsonResponse
from django.shortcuts import get_object_or_404, redirect, render

from mon_application.models import Etablissement

from .forms import EtablissementForm, EtablissementModelForm  # noqa: F401


def etablissement_list(request):
    etablissements = Etablissement.objects.select_related('categorie')
    return render(request, 'etablissement_list.html', {'etablissements': etablissements})


def detail_etablissement(request, id):
    etablissement = get_object_or_404(Etablissement.objects.select_related('categorie'), id=id)
    return render(request, 'detail_etablissement.html', {'etablissement': etablissement})


def home(request):
    return render(request, 'home.html')


def carte(request):
    return render(request, 'carte.html')

def creer_etablissement(request):
    if request.method =='POST':
        form= EtablissementModelForm(request.POST)
        if form.is_valid():
            etablissement=form.save()  # noqa: F841
            return redirect('etablissement_list')
    else:
        form=EtablissementModelForm()

    return render(request,'creer_etablissement.html', {'form':form})

def geojson_data(request):
    geojson={
        'type': 'FeatureCollection',
        'features': []
    }
    etablissements = Etablissement.objects.select_related('categorie').all()

    for eta in etablissements:
        geojson['features'].append({
            'type': 'Feature',
            'geometry': {
                'type': 'Point',
                'properties': {
                    'nom': eta.nom,
                    'categorie_nom ': eta.categorie.nom,
                },
            
            'geometry': {
                'type': 'Point',
                'coordinates': [
                    eta.geom.x, 
                    eta.geom.y
                    ],
            }
            
        },
        })

    return JsonResponse(geojson,json_dumps_params={
        'ensure_ascii': True})
    
