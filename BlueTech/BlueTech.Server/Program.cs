using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Configuration;
using BlueTech.Server.Data;
using BlueTech.Server.Services;
using BlueTech.Server.Helpers;
using DotNetEnv;
using BlueTech.Server.Services.ExternalApi;


var builder = WebApplication.CreateBuilder(args);
Env.Load();

// CORS
builder.Services.AddCors(options =>
{
    options.AddPolicy("AllowFrontend", policy =>
        policy.WithOrigins("http://localhost:65125")
              .AllowAnyHeader()
              .AllowAnyOrigin()
              .AllowAnyMethod());
});

// Swagger
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// External API Service (fikser feilen!)
builder.Services.AddHttpClient<ExternalApiService>();
builder.Services.AddScoped<MaterialApiClient>();
builder.Services.AddScoped<EnergyProductionsApiClient>();
builder.Services.AddScoped<ProductionApiClient>();
builder.Services.AddScoped<FactoryApiClient>();

builder.Services.AddControllers();

builder.Services.AddScoped<JwtTokenGenerator>();
// legger inn flere services
builder.Services.AddScoped<AuthService>();
builder.Services.AddScoped<ProductService>();
builder.Services.AddScoped<MaterialService>();
builder.Services.AddScoped<PowerPlantService>();
builder.Services.AddScoped<EnergyProductionService>();
builder.Services.AddScoped<ProductionService>();
builder.Services.AddScoped<FactoryService>();
builder.Services.AddScoped<EnergySourceService>();

// bakgrunnsjobb
builder.Services.AddHostedService<ApiBackgroundService>();
builder.Services.AddScoped<MaterialSyncHandler>();
builder.Services.AddScoped<EnergyProductionsSyncHandler>();
builder.Services.AddScoped<ProductionsSyncHandler>();
builder.Services.AddScoped<FactorySyncHandler>();

// Legger til database-konteksten og kobler den til SQL Server
builder.Services.AddDbContext<AppDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));

var app = builder.Build();


if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseAuthorization();
app.UseCors("AllowFrontend");
app.MapControllers();
app.Run();