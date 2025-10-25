import { getLocationByName } from "../location-util";

export async function GET(request, { params }) {
    const { name } = await params
    const location = getLocationByName(name);
    return Response.json(location);
}