public static class UserSignOutEndpoint
{
    public static RouteHandlerBuilder MapUserSignOutEndpoint (this RouteGroupBuilder group)
    {
        return group.MapPost("logout", UserSignOutHandler.Handle).RequireAuthorization();
    }
}