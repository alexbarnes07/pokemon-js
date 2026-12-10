/*
Realizado por: A.Barnes 
*/

const SUPABASE_URL = "https://xdvogusskrminhpjugru.supabase.co";
const SUPABASE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inhkdm9ndXNza3JtaW5ocGp1Z3J1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTY3NTE5MzMsImV4cCI6MjExMjMyNzkzM30.nPFa5oAe6z2surcEaG5bGisS-XUowRYqCWXXJwmGQ9E";

// variable db para pedir los pokemons a la base de datos
const db = window.supabase.createClient(SUPABASE_URL, SUPABASE_KEY);