
public class Project
{
    public int Id { get; set; }
    public string Title {get; set;} = "";
    public string Beschrijving {get; set;} = "";
    public string Afbeedling { get; set; } = "";
    public string Alt { get; set; } = "";
    public string ProjectLink { get; set; } = "";
    public string  Tag { get; set; } = "";
    public DateOnly? Datum { get; set; }
}
