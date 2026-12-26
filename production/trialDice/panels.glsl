// Rotate a whole engraved plate, including the normals used by the lighting pass.
void plateTurn(inout vec3 p, inout vec3 a, inout vec3 b, vec3 axis, float angle) {
    p = spin(p, axis, angle);
    a = spin(a, axis, angle);
    b = spin(b, axis, angle);
}

void panels(inout vec3 w, inout vec3 normalA, inout vec3 normalB) {
    if (abs(layerSign) < 0.5) return;
    float t = clamp(progress, 0.0, 1.0);
    bool exiting = layerSign < 0.0;
    if ((exiting && t <= 0.0) || (!exiting && t >= 1.0)) return;
    if ((exiting && t >= 1.0) || (!exiting && t <= 0.0)) {
        w = vec3(0.0);
        return;
    }

    // The d20's 129 Voronoi cells share just 20 exterior support planes.
    // Use the plane, never the cell seed, to drive every vertex of a plate.
    vec3 f = normalize(face);
    float radius = dot(pos.xyz, f);
    bool coin = activeFace < 1.5;
    bool collar = coin && abs(f.z) < 0.5;
    if (collar) {
        // Keep eight adjacent milled edges rigidly attached as one curved key.
        const float pitch = 0.5235987755983;
        float theta = pitch * (floor(atan(f.y, f.x) / pitch) + 0.5);
        f = vec3(cos(theta), sin(theta), 0.0);
        radius = 1.37;
    }
    vec3 axis = normalize(f * local);
    vec3 hinge = abs(f.z) > 0.98 ? vec3(0.28, 0.96, 0.0) : cross(vec3(0.0,0.0,1.0), f);
    hinge = normalize(hinge * local);
    float pair = floor(activeFace + 0.5) - (exiting ? 0.0 : 1.0);
    float hand = mod(pair, 2.0) < 0.5 ? 1.0 : -1.0;
    float bias = dot(f, vec3(0.36, 0.48, 0.8));

    float reach, size, tilt, twist, orbit;
    if (exiting) {
        // Lift the plates clear before opening the hinges. At full extension
        // they turn edge-first and retract into the outer ring of glints.
        float lift = smoothstep(0.0, 0.565, t);
        float open = smoothstep(0.16, 0.75, t);
        float retract = smoothstep(0.346, 0.975, t);
        reach = mix(radius, 2.12 + 0.047*bias, lift);
        size = (1.0 - 0.31*lift) * (1.0 - retract);
        tilt = (1.33 + 0.13*bias) * open;
        twist = (0.57 + 0.11*bias) * open;
        orbit = 0.48*lift + 0.28*retract;
        if (collar) {
            // A counter-rotating ring, clear of the emerging tetrahedron.
            orbit *= -0.77;
            tilt *= -1.19;
            size = (1.0 - 0.21*lift) * (1.0 - smoothstep(0.49,1.0,t));
        }
    } else {
        // The inner hub leads the plates. Last to unfold are the engraved
        // edges, so adjoining corners arrive together at their true vertices.
        float grow = smoothstep(0.1, 0.926, t);
        float fold = 1.0 - grow;
        float lock = smoothstep(0.765, 1.0, t);
        float recoil = 1.0 + 0.020*sin(3.14159265359*lock);
        reach = grow * (radius + 0.92*fold) * recoil;
        size = grow * (1.0 - 0.68*fold) * recoil;
        tilt = -(1.16 - 0.11*bias) * fold * sqrt(fold);
        twist = -(0.74 + 0.1*bias) * fold * fold;
        orbit = -0.79*fold + 0.027*sin(3.14159265359*lock);
    }

    w = (w - axis*radius) * size;
    plateTurn(w, normalA, normalB, axis, hand*twist);
    plateTurn(w, normalA, normalB, hinge, hand*tilt);
    w += axis*reach;
    plateTurn(w, normalA, normalB, vec3(0.0,0.28,0.96), hand*orbit);
}
