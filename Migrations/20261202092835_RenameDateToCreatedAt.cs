using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace course.Migrations
{
    /// <inheritdoc />
    public partial class RenameDateToCreatedAt : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "Date",
                table: "Attendances",
                newName: "CreatedAt");

            migrationBuilder.RenameIndex(
                name: "IX_Attendances_EmployeeID_Date",
                table: "Attendances",
                newName: "IX_Attendances_EmployeeID_CreatedAt");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameColumn(
                name: "CreatedAt",
                table: "Attendances",
                newName: "Date");

            migrationBuilder.RenameIndex(
                name: "IX_Attendances_EmployeeID_CreatedAt",
                table: "Attendances",
                newName: "IX_Attendances_EmployeeID_Date");
        }
    }
}
