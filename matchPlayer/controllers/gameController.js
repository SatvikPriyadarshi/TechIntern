const axios = require('axios');

// Function to transform the data structure by grouping players by event ID
const groupPlayersByEvent = (data) => {
    const eventsMap = {};
    data.entities.forEach(entity => {
        entity.players.forEach(player => {
            const eventID = player.event.event_id;
            if (!eventsMap[eventID]) {
                eventsMap[eventID] = {
                    event_id: eventID,
                    event_details: {
                        event_id: player.event.event_id,
                        home: player.event.home,
                        away: player.event.away,
                        own: player.event.own,
                        opponent: player.event.opponent,
                        time: player.event.time,
                        start_time: player.event.start_time,
                        event_status_id: player.event.event_status_id,
                        event_status: player.event.event_status,
                        home_score: player.event.home_score,
                        away_score: player.event.away_score,
                        status: player.event.status
                    },
                    gameDetails: {
                        no_of_players: entity.no_of_players,
                        lock_time: entity.lock_time,
                        promo: entity.promo,
                        game_id: entity.game_id,
                        game_order: entity.game_order
                    },
                    players: []
                };
            }

            const existingPlayer = eventsMap[eventID].players.find(p => p.player_id === player.player_id);
            if (!existingPlayer) {
                eventsMap[eventID].players.push({
                    player_id: player.player_id,
                    player_stat_id: player.player_stat_id,
                    player_sr_id: player.player_sr_id,
                    player_name: player.player_name,
                    player_image: player.player_image,
                    player_position: player.player_position,
                    markets: []
                });
            }

            // Find the player in the map and add the market data if vo player hai to uske related market data add kro
            const playerInEvent = eventsMap[eventID].players.find(p => p.player_id === player.player_id);
            playerInEvent.markets.push({
                prop_id: player.prop_id,
                game_id: player.game_id,
                lock_time: player.lock_time,
                question: player.question,
                options: player.options,
                bid_stats_name: player.bid_stats_name,
                bid_stats_value: player.bid_stats_value,
                event_name: player.event_name,
                player_team_colors: player.player_team_colors,
                season_id: player.season_id,
                promo: player.promo,
                order_one: player.order_one,
                order_two: player.order_two,
                spot_base_sort: player.spot_base_sort
            });
        });
    });

    return {
        status: data.status,
        page_no: data.page_no,
        player_img_base_url: data.player_img_base_url,
        message: data.message,
        events: Object.values(eventsMap)
    };
};

// Function to fetch raw data from the API
const orginalData = async (req, res) => {
    let config = {
        method: 'get',
        maxBodyLength: Infinity,
        url: 'https://node.drafters.info/props-game/get-props-games/2?stats=',
        headers: { 
          'authorizations': 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpYXQiOjE3MzE0MDEzNDYsImp0aSI6Ik9ERTROVEl4Tkdaa01ERTFPRGMyTXpjNE5HTXlOamhrT0RKaVlqUm1aVE5tTmpNNVpHTmtNemMwTkRJNU9EWTJOemN4TWpnd09EZzJORGMyTkRZek13PT0iLCJpc3MiOiJodHRwczpcL1wvYXBpLmRyYWZ0ZXJzLmNvbVwvIiwibmJmIjoxNzMxNDAxMzM2LCJleHAiOjE3NjI1MDUzMzYsImRhdGEiOnsiaWQiOiIyODAxNiIsInVzZXJuYW1lIjoiZ2FyeWQiLCJkcmFmdGVyc19pZCI6ImdhcnlkZGQiLCJlbWFpbCI6ImdhcnlAZHJhZnRlcnMuY29tIn19.FvF8QF4asYKVEJf6neWY63AFHZrxQd5gkhbgZrUayKg'
        }
      };
    try {
        const response = await axios.request(config);
        res.status(200).json(response.data);
    } catch (error) {
        console.error("Oops! There was an error fetching the games. Please try again.", error);
        res.status(500).json({ message: "Oops! Something went wrong while fetching the games. Please try again."});
    }
};

// Function to fetch and transform data from the API
const transFormData = async (req, res) => {
    let config = {
        method: 'get',
        maxBodyLength: Infinity,
        url: 'https://node.drafters.info/props-game/get-props-games/2?stats=',
        headers: { 
          'authorizations': 'eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJpYXQiOjE3MzE0MDEzNDYsImp0aSI6Ik9ERTROVEl4Tkdaa01ERTFPRGMyTXpjNE5HTXlOamhrT0RKaVlqUm1aVE5tTmpNNVpHTmtNemMwTkRJNU9EWTJOemN4TWpnd09EZzJORGMyTkRZek13PT0iLCJpc3MiOiJodHRwczpcL1wvYXBpLmRyYWZ0ZXJzLmNvbVwvIiwibmJmIjoxNzMxNDAxMzM2LCJleHAiOjE3NjI1MDUzMzYsImRhdGEiOnsiaWQiOiIyODAxNiIsInVzZXJuYW1lIjoiZ2FyeWQiLCJkcmFmdGVyc19pZCI6ImdhcnlkZGQiLCJlbWFpbCI6ImdhcnlAZHJhZnRlcnMuY29tIn19.FvF8QF4asYKVEJf6neWY63AFHZrxQd5gkhbgZrUayKg'
        }
      };
    try {
        const response = await axios.request(config);
        const transformedData = groupPlayersByEvent(response.data);
        res.status(200).json(transformedData);
    } catch (error) {
        console.error("Oops! We encountered an issue while fetching the games. Please try again.", error);
        res.status(500).json({ message:  "Oops! Something went wrong while fetching the games. Please try again later."});
    }
};

module.exports = { orginalData, transFormData };
