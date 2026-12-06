using Microsoft.AspNetCore.Identity;
public static class UserSignOutHandler
{
    public static async Task<IResult> Handle (IUserStore store)
    {
        await store.SignOutAsync();
        return Results.Ok("Je bent uitgelogd");
    }
}