# Circulations

Projet d'Interopérabilité - BUT3 Informatique DWM, IUT Nancy-Charlemagne

Johan Schaeffer

Page HTML qui fait appel à plusieurs API en JavaScript (`fetch`) pour aider à décider si on prend un vélo vélOStan'lib ou pas : météo, qualité de l'air et vélos disponibles

Page en ligne : https://webetu.iutnc.univ-lorraine.fr/~e17550u/e17550u/Interop/circulations.html

## Fichiers

- `circulations.html` : la page
- `circulations.js` : les appels aux API et la carte

## API utilisées

- Géolocalisation IP (JSON) : https://ipapi.co/json/
- Météo (JSON) : Infoclimat (https://www.infoclimat.fr/public-api/gfs/json)
- Qualité de l'air (JSON) : indice ATMO Grand Est (https://services3.arcgis.com/Is0UwT37raQYl9Jj/arcgis/rest/services/ind_grandest/FeatureServer/0/query)
- Stations vélOStan'lib (GBFS) : https://api.cyclocity.fr/contracts/nancy/gbfs/station_information.json
- Disponibilités des vélos (GBFS) : https://api.cyclocity.fr/contracts/nancy/gbfs/station_status.json

Les URL exactes sont en bas de la page.

## Fonctionnement

1. La page géolocalise l'IP du visiteur. Si elle n'est pas à Nancy, elle prend les coordonnées de l'IUT
2. Météo : la prochaine prévision d'Infoclimat (température, pluie, vent)
3. Qualité de l'air : l'indice ATMO du jour pour Nancy, avec une icône de couleur
4. Vélos : carte Leaflet avec la position et toutes les stations. Chaque popup donne le nombre de vélos et de places libres

Si une API ne répond pas, un message s'affiche à la place du bloc
