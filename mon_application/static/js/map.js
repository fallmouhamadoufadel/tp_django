const data = {
  "type": "FeatureCollection",
  "features": [
    {
      "type": "Feature",
      "properties": {
        "nom": "Bubliotheque"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9636198,
          14.7911597
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "nom": "UFR SES"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9621571,
          14.7916412
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "nom": "Laboratoire"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9611829,
          14.7921433
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "nom": "Rectorat"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.960079,
          14.791472
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "nom": "Bloc Administration URF SI"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9610645,
          14.7913308
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "nom": "Bloc pedagogique UFR SI"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9616971,
          14.7907721
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "nom": "Pedagogique IUT"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9623906,
          14.790431
        ]
      }
    },
    {
      "type": "Feature",
      "properties": {
        "nom": "Amphi UIT"
      },
      "geometry": {
        "type": "Point",
        "coordinates": [
          -16.9626522,
          14.7902134
        ]
      }
    }
  ]
}

window.addEventListener("map:init", function (e) {
    const detail = e.detail;
    const map = detail.map;
    const lc = map.layerscontrol;
    const data_GeoJSON = L.geoJSON(data, {
        onEachFeature: function (feature, layer) {
            const nom = feature.properties.nom;
            layer.bindPopup("<b>" + nom + "</b>");
        }

    }).addTo(map);  

    lc.addOverlay(data_GeoJSON, "UIDT");

    fetch("/mon_application/api/data.geojson/")
    .then

},false);

