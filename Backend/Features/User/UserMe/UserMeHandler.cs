using System.Security.Claims;

public static class UserMeHandler
{
    public static async Task<IResult> Handle (ClaimsPrincipal user)
    {
        return Results.Ok(new {isAdmin = user.IsInRole("Admin")});
    }
}