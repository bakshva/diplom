using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace course.Migrations
{
    /// <inheritdoc />
    public partial class AddAttendanceIndex : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.CreateIndex(
                name: "IX_Attendances_Date",
                table: "Attendances",
                column: "Date");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Attendances_Date",
                table: "Attendances");
        }
    }
}
