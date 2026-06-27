/** @odoo-module **/

import { Component } from "@odoo/owl";
import { ProductScreen } from "@point_of_sale/app/screens/product_screen/product_screen";
import { patch } from "@web/core/utils/patch";

// ─── Patch de l'écran produits ───────────────────────────────────────────────
patch(ProductScreen.prototype, {

    /**
     * Appelé au montage du composant ProductScreen.
     * On peut initialiser des données personnalisées ici.
     */
    setup() {
        super.setup(...arguments);
        console.log("[MyPOS] ProductScreen chargé avec succès ✓");
    },

    /**
     * Exemple : action déclenchée par le bouton personnalisé
     */
    onClickCustomButton() {
        console.log("[MyPOS] Bouton personnalisé cliqué !");
        // Ici tu peux : ouvrir un popup, appeler un RPC, modifier la commande…
        const order = this.pos.get_order();
        if (order) {
            order.custom_note = "Note ajoutée depuis le bouton !";
            console.log("[MyPOS] Note ajoutée à la commande :", order.custom_note);
        }
    },
});