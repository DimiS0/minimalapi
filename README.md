# MinimalAPI – Projecten en Blogs

Backend voor mijn portfoliosite, Via de API kun je projecten aanmaken, opvragen, wijzigen en verwijderen en blog/s opvragen.

## Belangerijke instellingen

Controleer je versie met `dotnet --version`

- Zorg dat je versie .NET 10.0 SDK hebt gedownload: https://dotnet.microsoft.com/download
- SQL Server download: https://www.microsoft.com/sql-server/sql-server-downloads
- EF Core-tools: `dotnet tool install --global dotnet-ef`

## Database aanmaken
1. Open `appsettings.json` en pas de connection string `ProjectsDatabase` aan naar jouw SQL Server connection string.

2. Voer in de projectmap: `dotnet ef database update`

   De migraties maken de database en de tabellen aan.

## Applicatie starten en sluiten
1. Voer in de projectmap uit in de backend folder:

      # Terminal 1
      cd .\Backend
      dotnet run

2. Als je klaar bent kun je de aplicatie stoppen door in de terminal `ctrl c`

## React

Start React in een tweede terminal:

      # Terminal 2
      cd .\Frontend
      npm ci
      npm run dev

Vite start React lokaal als ontwikkelserver. Vite stuurt verzoeken naar /projects, /Blogs en /auth door naar de API op http://localhost:5041. Daardoor kan React lokaal met de backend communiceren.

## Endpoints testen

de endpoints kan je via de file minimalapi.http testen dit is handmatig en dan moet je op send request drukken om een response te krijgen, maar je kan ook met swagger testen 

- Open in je browser de URL die in de terminal staat, met `/swagger` erachter, bijvoorbeeld voor mij stond er in de terminal http://localhost:5041 dus wordt het `http://localhost:5041/swagger`. Daar kun je alle endpoints makkelijk testen.

## seeder wachtwoord veranderen voor admin
 maakt de rollen Gast en Admin. nieuwe registraties krijgen Gast. de Admin wordt alleen aangemaakt als Seed:AdminPassword is ingesteld.

1. : 
 dotnet user-secrets init

2. :
dotnet user-secrets set "Seed:AdminPassword" "<eigen wachtwoord>"

## Lokaal starten met Docker Compose

Vereist: Docker Desktop.

1. Maak in de hoofdmap van de repository een `.env`-bestand op basis van `.env.example`.
2. Vul in `.env` sterke **lokale** wachtwoorden in. Commit dit bestand niet.
3. Start de applicatie vanuit de hoofdmap:

   ```powershell
   docker compose up --build -d
   ```

4. Open (http://localhost:8080).

De API voert bij het opstarten de database-migraties uit. De databasegegevens worden lokaal bewaard in het Docke volume `dbdata`.

Stop de containers zonder de databasegegevens te verwijderen:

```powershell
docker compose down
```

Na wijzigingen aan de frontend of API kun je die containers opnieuw bouwen:

```powershell
docker compose up --build -d api web
```
wil je ook databasevolume verwijderen?.
`docker compose down -v` 

## Handmatig publiceren naar Azure

De ci-cd controleert en bouwt de applicatie, maar publiceert niet automatisch naar Azure. Met onderstaande stappen publiceer je handmatig. Je hebt Docker, Azure CLI en voldoende rechten nodig.

Voer dit uit in PowerShell vanuit de hoofdmap van de repository. Commit eerst de versie die je wilt publiceren; de tag verwijst naar die commit.

Vul je eigen resourcegroepnaam in:

```powershell
$resourceGroup = "minimalapi-resourcegroup"
$tag = (git rev-parse --short HEAD).Trim()
Write-Output "Tag voor deze publicatie: $tag"
```

Log in en meld Docker aan bij Azure Container Registry:

```powershell
az login
az acr login --name minimalapidimi
```

Bouw en publiceer de API- en frontend-images:

```powershell
docker build -t minimalapidimi.azurecr.io/minimalapi-api:$tag .\Backend
docker push minimalapidimi.azurecr.io/minimalapi-api:$tag

docker build -t minimalapidimi.azurecr.io/minimalapi-web:$tag .\Frontend
docker push minimalapidimi.azurecr.io/minimalapi-web:$tag
```

Werk daarna de twee Azure Container Apps bij naar die images:

```powershell
az containerapp update --name minimalapi-api --resource-group $resourceGroup --image minimalapidimi.azurecr.io/minimalapi-api:$tag
az containerapp update --name minimalapi-web --resource-group $resourceGroup --image minimalapidimi.azurecr.io/minimalapi-web:$tag
```

Controleer welke image tags Azure gebruikt:

```powershell
az containerapp show --name minimalapi-api --resource-group $resourceGroup --query "properties.template.containers[0].image" -o tsv
az containerapp show --name minimalapi-web --resource-group $resourceGroup --query "properties.template.containers[0].image" -o tsv
```

### API-verbinding en website-URL

```powershell
az containerapp ingress update --name minimalapi-api --resource-group $resourceGroup --allow-insecure true

# Configureer de frontend om de intern bereikbare API te gebruiken.
$apiUrl = az containerapp show --name minimalapi-api --resource-group $resourceGroup --query "properties.configuration.ingress.fqdn" -o tsv
az containerapp update --name minimalapi-web --resource-group $resourceGroup --set-env-vars "API_ORIGIN=http://$apiUrl"

# Toon de publieke URL van de website.
$webUrl = az containerapp show --name minimalapi-web --resource-group $resourceGroup --query "properties.configuration.ingress.fqdn" -o tsv
Write-Output "Website: https://$webUrl"
```

De tag is gebaseerd op de Git commit, zodat je kunt terugvinden welke versie je hebt gepubliceerd. database staat los van de containers.