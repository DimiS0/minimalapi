using Microsoft.AspNetCore.Identity;

public static class UserSignInHandler
{
    public static async Task<IResult> Handle (SignInRequest request, IUserStore store)
    {
        var result = await store.RegisterAsync(request.Email, request.Password);

        if (!result.Succeeded)
        {
            return Results.BadRequest(result.Errors);
        }
        return Results.Ok();
    } 
}