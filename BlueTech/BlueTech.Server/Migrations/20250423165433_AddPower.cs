using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace BlueTech.Server.Migrations
{
    /// <inheritdoc />
    public partial class AddPower : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Sales_Productions_ProductionId",
                table: "Sales");

            migrationBuilder.DropIndex(
                name: "IX_Sales_ProductionId",
                table: "Sales");

            migrationBuilder.RenameColumn(
                name: "SorceTypeId",
                table: "Sales",
                newName: "SourceTypeId");

            migrationBuilder.RenameColumn(
                name: "SaleSorceId",
                table: "Sales",
                newName: "SaleSourceId");

            migrationBuilder.RenameColumn(
                name: "EnergySource",
                table: "Factories",
                newName: "EnergySourceId");

            migrationBuilder.CreateTable(
                name: "Batteries",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false),
                    Capacity = table.Column<int>(type: "int", nullable: false),
                    StoredQuantity = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Batteries", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "EnergySources",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false),
                    SourceType = table.Column<int>(type: "int", nullable: false),
                    SourceId = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_EnergySources", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "FactoryProductionRateHistory",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    FactoryId = table.Column<int>(type: "int", nullable: false),
                    ProductionRate = table.Column<int>(type: "int", nullable: false),
                    EffectiveFrom = table.Column<DateTime>(type: "datetime2", nullable: false),
                    EffectiveTo = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_FactoryProductionRateHistory", x => x.Id);
                    table.ForeignKey(
                        name: "FK_FactoryProductionRateHistory_Factories_FactoryId",
                        column: x => x.FactoryId,
                        principalTable: "Factories",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "PowerPlants",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    IsRunning = table.Column<bool>(type: "bit", nullable: false),
                    PowerPlantConfiguration = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    CurrentProductionCapacity = table.Column<int>(type: "int", nullable: false),
                    MaxProductionCapacity = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_PowerPlants", x => x.Id);
                });

            migrationBuilder.CreateTable(
                name: "EnergyProductions",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false),
                    PowerPlantId = table.Column<int>(type: "int", nullable: false),
                    ProducedAmount = table.Column<int>(type: "int", nullable: false),
                    SoldAmount = table.Column<int>(type: "int", nullable: false),
                    StoredAmount = table.Column<int>(type: "int", nullable: false),
                    UsedAmount = table.Column<int>(type: "int", nullable: false),
                    ProducedAt = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_EnergyProductions", x => x.Id);
                    table.ForeignKey(
                        name: "FK_EnergyProductions_PowerPlants_PowerPlantId",
                        column: x => x.PowerPlantId,
                        principalTable: "PowerPlants",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateTable(
                name: "EnergyTransactions",
                columns: table => new
                {
                    Id = table.Column<int>(type: "int", nullable: false)
                        .Annotation("SqlServer:Identity", "1, 1"),
                    EnergyProductionId = table.Column<int>(type: "int", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Quantity = table.Column<int>(type: "int", nullable: false),
                    TransactionDate = table.Column<DateTime>(type: "datetime2", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_EnergyTransactions", x => x.Id);
                    table.ForeignKey(
                        name: "FK_EnergyTransactions_EnergyProductions_EnergyProductionId",
                        column: x => x.EnergyProductionId,
                        principalTable: "EnergyProductions",
                        principalColumn: "Id",
                        onDelete: ReferentialAction.Restrict);
                });

            migrationBuilder.CreateIndex(
                name: "IX_Factories_EnergySourceId",
                table: "Factories",
                column: "EnergySourceId");

            migrationBuilder.CreateIndex(
                name: "IX_EnergyProductions_PowerPlantId",
                table: "EnergyProductions",
                column: "PowerPlantId");

            migrationBuilder.CreateIndex(
                name: "IX_EnergyTransactions_EnergyProductionId",
                table: "EnergyTransactions",
                column: "EnergyProductionId");

            migrationBuilder.CreateIndex(
                name: "IX_FactoryProductionRateHistory_FactoryId",
                table: "FactoryProductionRateHistory",
                column: "FactoryId");

            migrationBuilder.AddForeignKey(
                name: "FK_Factories_EnergySources_EnergySourceId",
                table: "Factories",
                column: "EnergySourceId",
                principalTable: "EnergySources",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Factories_EnergySources_EnergySourceId",
                table: "Factories");

            migrationBuilder.DropTable(
                name: "Batteries");

            migrationBuilder.DropTable(
                name: "EnergySources");

            migrationBuilder.DropTable(
                name: "EnergyTransactions");

            migrationBuilder.DropTable(
                name: "FactoryProductionRateHistory");

            migrationBuilder.DropTable(
                name: "EnergyProductions");

            migrationBuilder.DropTable(
                name: "PowerPlants");

            migrationBuilder.DropIndex(
                name: "IX_Factories_EnergySourceId",
                table: "Factories");

            migrationBuilder.RenameColumn(
                name: "SourceTypeId",
                table: "Sales",
                newName: "SorceTypeId");

            migrationBuilder.RenameColumn(
                name: "SaleSourceId",
                table: "Sales",
                newName: "SaleSorceId");

            migrationBuilder.RenameColumn(
                name: "EnergySourceId",
                table: "Factories",
                newName: "EnergySource");

            migrationBuilder.CreateIndex(
                name: "IX_Sales_ProductionId",
                table: "Sales",
                column: "ProductionId");

            migrationBuilder.AddForeignKey(
                name: "FK_Sales_Productions_ProductionId",
                table: "Sales",
                column: "ProductionId",
                principalTable: "Productions",
                principalColumn: "Id",
                onDelete: ReferentialAction.Restrict);
        }
    }
}
