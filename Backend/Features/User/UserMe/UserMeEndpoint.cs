public static class UserMeEndpoint
{
    public static RouteHandlerBuilder MapUserMeEndpoint(this RouteGroupBuilder group)
    {
        return group.MapGet("/me", UserMeHandler.Handle);
    }
}