from mcr.microsoft.com/dotnet/sdk:10.0 as build
workdir /src
copy . .
run dotnet publish minimalapi.csproj -c release -o /out /p UseAppHost=false

from mcr.microsoft.com/dotnet/aspnet:10.0
workdir /app
copy --from=build /out .
entrypoint ["dotnet", "minimalapi.dll"]